import React, {type ReactNode} from 'react';
import {items, resolveItem} from '@site/src/data/items/index';
import {machines} from '@site/src/data/machines/index';
import type {
  AnySizeShapedRecipe,
  ItemStack,
  OutputStack,
  Recipe,
  ResolvedStack,
  TableArrowDir,
  TableLayout,
  TablePos,
  TableRecipe,
} from './types';
import Slot from './Slot';
import ItemName from '../ItemName';
import styles from './styles.module.css';

function blockTextureOf(block?: string | string[]): string | null {
  if (!block) return null;
  const first = Array.isArray(block) ? block[0] : block.split(',')[0];
  const id = first?.trim();
  return id ? `/img/Minecraft/block/${id}.png` : null;
}

/**
 * 兼容手写的贴图路径：反斜杠、缺前导斜杠、误粘的绝对路径（只要位于 static 下）
 * 例：`F:\proj\static\img\x.png` -> `/img/x.png`
 */
function normalizeTexture(path: string): string {
  let p = path.trim().replace(/\\/g, '/');
  const marker = '/static/';
  const idx = p.indexOf(marker);
  if (idx >= 0) {
    p = p.slice(idx + marker.length - 1);
  }
  if (!p.startsWith('/')) p = `/${p}`;
  return p;
}

function resolveStack(s: ItemStack | undefined): ResolvedStack | undefined {
  if (!s) return undefined;
  const base = s.id ? resolveItem(s.id) : {name: s.name ?? '', texture: s.texture ?? null};
  const rawTexture = s.texture ?? base.texture ?? null;
  const texture = rawTexture ? normalizeTexture(rawTexture) : null;
  const fallback = blockTextureOf(base.block);
  return {
    ...base,
    name: s.name ?? base.name,
    texture,
    // 主贴图与回退相同就不必重试
    fallbackTexture: fallback && fallback !== texture ? fallback : null,
    count: s.count,
    chance: (s as OutputStack).chance,
  };
}

/** 机器：字符串时依次查 machines 表、物品库，最后当作方块模型 id */
function resolveMachine(m: ItemStack | string | undefined): ResolvedStack | undefined {
  if (!m) return undefined;
  if (typeof m !== 'string') return resolveStack(m);
  const def = machines[m];
  if (def) {
    const texture = def.texture ? normalizeTexture(def.texture) : null;
    const fallback = blockTextureOf(def.block);
    return {
      name: def.name ?? m,
      texture,
      block: def.block,
      link: def.link,
      glint: def.glint,
      fallbackTexture: fallback && fallback !== texture ? fallback : null,
    };
  }
  if (items[m]) return resolveStack({id: m});
  // 都没登记：当成原版方块模型 id（如 furnace、crafting_table），直接渲 3D 图标
  return {name: m, texture: null, block: m, fallbackTexture: null};
}

function ShapedGrid({
  recipe,
}: {
  recipe: Extract<Recipe, {type: 'shaped'}>;
}): ReactNode {
  const rows = recipe.pattern.slice(0, 3);
  while (rows.length < 3) rows.push('   ');
  return (
    <div className={styles.grid3x3}>
      {rows.flatMap((row, r) =>
        row.padEnd(3).slice(0, 3).split('').map((ch, c) => (
          <Slot
            key={`${r}-${c}`}
            item={ch === ' ' ? undefined : resolveStack(recipe.materials[ch])}
          />
        )),
      )}
    </div>
  );
}

function ShapelessGrid({
  recipe,
}: {
  recipe: Extract<Recipe, {type: 'shapeless'}>;
}): ReactNode {
  const slots = [...recipe.ingredients];
  while (slots.length < 9) slots.push(undefined);
  return (
    <div className={styles.grid3x3}>
      {slots.map((s, i) => (
        <Slot key={i} item={resolveStack(s)} />
      ))}
    </div>
  );
}

function Furnace({recipe}: {recipe: Extract<Recipe, {type: 'furnace'}>}): ReactNode {
  return (
    <div className={styles.furnace}>
      <Slot item={resolveStack(recipe.input)} />
      <div className={styles.furnaceArrow}>↓</div>
      <Slot item={resolveStack(recipe.result)} />
    </div>
  );
}

function formatMeta(value: string | number, unit: string): string {
  return typeof value === 'number' ? `${value}${unit}` : value;
}

function collectShapedMaterials(
  recipe: AnySizeShapedRecipe,
  pattern: string[],
): {key: string; item: ResolvedStack; count: number}[] {
  const totals = new Map<string, {item: ResolvedStack; count: number}>();
  for (const row of pattern) {
    for (const ch of row) {
      if (ch === ' ') continue;
      const source = recipe.materials[ch];
      if (!source) continue;
      const item = resolveStack(source);
      if (!item) continue;
      const key = source.id ?? ch;
      const count = source.count ?? 1;
      const previous = totals.get(key);
      if (previous) previous.count += count;
      else totals.set(key, {item, count});
    }
  }
  return Array.from(totals, ([key, value]) => ({key, ...value}));
}

const TABLE_ARROW_ANGLE: Record<TableArrowDir, number> = {
  right: 0,
  'down-right': 45,
  down: 90,
  'down-left': 135,
  left: 180,
  'up-left': 225,
  up: 270,
  'up-right': 315,
};

/** 非标准合成表里的方向箭头 */
function TableArrow({dir}: {dir: TableArrowDir}): ReactNode {
  return (
    <div className={styles.tableArrow} aria-hidden="true">
      <svg
        viewBox="0 0 40 40"
        style={{transform: `rotate(${TABLE_ARROW_ANGLE[dir]}deg)`}}>
        <line
          x1="7"
          y1="20"
          x2="28"
          y2="20"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path d="M27 13 L35 20 L27 27 Z" fill="currentColor" />
      </svg>
    </div>
  );
}

/**
 * 位置统一换算成行优先序号（从 1 开始），越界返回 null。
 * 支持序号和 `"行,列"` 坐标两种写法。
 */
function tableIndex(pos: TablePos, table: TableLayout): number | null {
  let row: number;
  let col: number;
  if (typeof pos === 'string' && pos.includes(',')) {
    const [rowRaw, colRaw] = pos.split(',');
    row = Number(rowRaw.trim()) - 1;
    col = Number(colRaw.trim()) - 1;
  } else {
    const value = typeof pos === 'string' ? Number(pos) : pos;
    if (!Number.isInteger(value) || value < 1) return null;
    row = Math.floor((value - 1) / table.columns);
    col = (value - 1) % table.columns;
  }
  if (!Number.isInteger(row) || !Number.isInteger(col)) return null;
  if (row < 0 || col < 0 || row >= table.rows || col >= table.columns) return null;
  return row * table.columns + col + 1;
}

/** 所有已声明格子的最小包围盒；没有声明格子时返回 null */
function tableBounds(table: TableLayout): {
  top: number;
  bottom: number;
  left: number;
  right: number;
} | null {
  const indices: number[] = [];
  const add = (pos: TablePos) => {
    const index = tableIndex(pos, table);
    if (index != null) indices.push(index);
  };
  table.inputs.forEach(add);
  table.outputs.forEach(add);
  Object.keys(table.arrows ?? {}).forEach(add);
  if (!indices.length) return null;
  const rowOf = (index: number) => Math.floor((index - 1) / table.columns);
  const colOf = (index: number) => (index - 1) % table.columns;
  return {
    top: Math.min(...indices.map(rowOf)),
    bottom: Math.max(...indices.map(rowOf)),
    left: Math.min(...indices.map(colOf)),
    right: Math.max(...indices.map(colOf)),
  };
}

/** 按输入格顺序分配 pattern 字符，并解析成物品 */
function collectTableInputs(
  recipe: TableRecipe,
): {index: number; ch?: string; item?: ResolvedStack}[] {
  const chars = (recipe.pattern ?? []).join('');
  const entries: {index: number; ch?: string; item?: ResolvedStack}[] = [];
  recipe.table.inputs.forEach((pos, i) => {
    const index = tableIndex(pos, recipe.table);
    if (index == null) return;
    const ch = chars[i];
    if (ch === undefined || ch === ' ' || ch === '') {
      entries.push({index});
      return;
    }
    entries.push({index, ch, item: resolveStack(recipe.materials?.[ch])});
  });
  return entries;
}

function TableGrid({recipe}: {recipe: TableRecipe}): ReactNode {
  const {table} = recipe;
  const bounds = tableBounds(table);
  if (!bounds) return null;
  const rows = bounds.bottom - bounds.top + 1;
  const columns = bounds.right - bounds.left + 1;
  const inputEntries = collectTableInputs(recipe);
  const inputPositions = new Set(inputEntries.map(({index}) => index));
  const inputs = new Map(inputEntries.map(({index, item}) => [index, item]));
  const outputPositions = new Set<number>();
  const outputs = new Map<number, ResolvedStack | undefined>();
  table.outputs.forEach((pos, index) => {
    const normalized = tableIndex(pos, table);
    if (normalized == null) return;
    outputPositions.add(normalized);
    outputs.set(normalized, resolveStack(recipe.results?.[index]));
  });
  const arrows = new Map<number, TableArrowDir>();
  for (const [key, dir] of Object.entries(table.arrows ?? {})) {
    const normalized = tableIndex(key, table);
    if (normalized != null) arrows.set(normalized, dir);
  }
  const cells: ReactNode[] = [];

  for (let r = bounds.top; r <= bounds.bottom; r++) {
    for (let c = bounds.left; c <= bounds.right; c++) {
      const pos = r * table.columns + c + 1;
      const key = `${r}-${c}`;
      const arrow = arrows.get(pos);
      if (inputPositions.has(pos)) {
        cells.push(<Slot key={key} item={inputs.get(pos)} />);
      } else if (outputPositions.has(pos)) {
        cells.push(<Slot key={key} item={outputs.get(pos)} />);
      } else if (arrow) {
        cells.push(<TableArrow key={key} dir={arrow} />);
      } else {
        // 未声明输入/输出的格子只占位，不渲染槽位
        cells.push(<div className={styles.tableBlank} key={key} />);
      }
    }
  }

  return (
    <div className={styles.gridScroll}>
      <div
        className={styles.tableGrid}
        style={{
          gridTemplateColumns: `repeat(${columns}, 40px)`,
          gridTemplateRows: `repeat(${rows}, 40px)`,
        }}>
        {cells}
      </div>
    </div>
  );
}

function collectTableMaterials(
  recipe: TableRecipe,
): {key: string; item: ResolvedStack; count: number}[] {
  const totals = new Map<string, {item: ResolvedStack; count: number}>();
  for (const {ch, item} of collectTableInputs(recipe)) {
    if (!ch || !item) continue;
    const source = recipe.materials?.[ch];
    const key = source?.id ?? ch;
    const count = source?.count ?? 1;
    const previous = totals.get(key);
    if (previous) previous.count += count;
    else totals.set(key, {item, count});
  }
  return Array.from(totals, ([key, value]) => ({key, ...value}));
}

/** 任意行列的有序合成；网格下方按物品汇总材料总量。 */
export function ShapedRecipeViewer({
  recipe,
}: {
  recipe: AnySizeShapedRecipe;
}): ReactNode {
  const rawPattern = recipe.pattern ?? [];
  const columns =
    recipe.columns ?? Math.max(1, ...rawPattern.map((row) => row.length));
  const rows = recipe.rows ?? Math.max(1, rawPattern.length);
  // 未写到的位置按空气补齐，超出 rows/columns 的部分截断
  const pattern = Array.from({length: rows}, (_, r) =>
    (rawPattern[r] ?? '').padEnd(columns, ' ').slice(0, columns),
  );
  const machine = resolveMachine(recipe.machine);
  const outputs = (
    recipe.results?.length ? recipe.results : recipe.result ? [recipe.result] : []
  )
    .map(resolveStack)
    .filter((o): o is ResolvedStack => !!o);
  // 产物固定网格（可选）：只给一边时另一边按产物数量补足，不会漏掉任何产物
  const resultGrid = recipe.resultRows != null || recipe.resultColumns != null;
  let resultColumns = 0;
  let resultRows = 0;
  if (resultGrid) {
    const n = Math.max(1, outputs.length);
    if (recipe.resultColumns && recipe.resultRows) {
      resultColumns = recipe.resultColumns;
      resultRows = Math.max(recipe.resultRows, Math.ceil(n / resultColumns));
    } else if (recipe.resultColumns) {
      resultColumns = recipe.resultColumns;
      resultRows = Math.ceil(n / resultColumns);
    } else {
      resultRows = recipe.resultRows!;
      resultColumns = Math.ceil(n / resultRows);
    }
  }
  const materials = collectShapedMaterials(recipe, pattern);
  const showMaterials = recipe.showMaterials !== false && materials.length > 0;
  const machinePosition = recipe.machinePosition ?? 'top';
  const machineBadge = machine ? (
    <div className={styles.shapedMachine}>
      <Slot item={machine} />
      <span>使用：<ItemName name={machine.name} /></span>
    </div>
  ) : null;

  return (
    <div className={styles.shapedRecipe}>
      {/* 框内三行：机器 / 输入 → 产物 → 时间电量 / 所需材料 */}
      {machineBadge && machinePosition === 'top' && machineBadge}
      <div className={styles.shapedRow}>
        {machineBadge && machinePosition === 'left' && machineBadge}
        <div className={styles.gridScroll}>
          <div
            className={`${styles.grid3x3} ${styles.dynamicGrid}`}
            style={{
              gridTemplateColumns: `repeat(${columns}, 40px)`,
              gridTemplateRows: `repeat(${rows}, 40px)`,
            }}>
            {pattern.flatMap((row, r) =>
              row.padEnd(columns, ' ').split('').map((ch, c) => (
                <Slot
                  key={`${r}-${c}`}
                  item={ch === ' ' ? undefined : resolveStack(recipe.materials[ch])}
                />
              )),
            )}
          </div>
        </div>
        <div className={styles.shapedOutput}>
          <span className={styles.arrow}>→</span>
          {outputs.length === 0 ? (
            <span>无产物</span>
          ) : resultGrid ? (
            <div
              className={styles.outputGrid}
              style={{
                gridTemplateColumns: `repeat(${resultColumns}, 40px)`,
                gridTemplateRows: `repeat(${resultRows}, 40px)`,
              }}>
              {Array.from({length: resultColumns * resultRows}, (_, i) => (
                <Slot key={i} item={outputs[i]} />
              ))}
            </div>
          ) : (
            <div className={styles.outputList}>
              {outputs.map((output, i) => (
                <div className={styles.outputItem} key={`${output.name}-${i}`}>
                  <Slot item={output} />
                  <span><ItemName name={output.name} /></span>
                </div>
              ))}
            </div>
          )}
        </div>
        {(recipe.time != null || recipe.energy != null) && (
          <div className={styles.shapedMeta}>
            {recipe.time != null && <div>时间：{formatMeta(recipe.time, 's')}</div>}
            {recipe.energy != null && (
              <div>消耗电量：{formatMeta(recipe.energy, 'J')}</div>
            )}
          </div>
        )}
      </div>
      {showMaterials && (
        <div className={styles.materialSummary}>
          <div className={styles.materialTitle}>所需材料</div>
          <div className={styles.materialList}>
            {materials.map(({key, item, count}) => (
              <div className={styles.materialItem} key={key}>
                <Slot item={item} />
                <span><ItemName name={item.name} /> × {count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** 非标准合成表：按 table 声明裁剪渲染，机器/材料汇总可配置。 */
export function TableRecipeViewer({recipe}: {recipe: TableRecipe}): ReactNode {
  const machine = resolveMachine(recipe.machine);
  const machinePosition = recipe.machinePosition ?? 'top';
  const machineBadge = machine ? (
    <div className={styles.shapedMachine}>
      <Slot item={machine} />
      <span>使用：<ItemName name={machine.name} /></span>
    </div>
  ) : null;
  const materials =
    recipe.showMaterials === false ? [] : collectTableMaterials(recipe);

  return (
    <div className={styles.shapedRecipe}>
      {machineBadge && machinePosition === 'top' && machineBadge}
      <div className={styles.shapedRow}>
        {machineBadge && machinePosition === 'left' && machineBadge}
        <TableGrid recipe={recipe} />
        {(recipe.time != null || recipe.energy != null) && (
          <div className={styles.shapedMeta}>
            {recipe.time != null && <div>时间：{formatMeta(recipe.time, 's')}</div>}
            {recipe.energy != null && (
              <div>消耗电量：{formatMeta(recipe.energy, 'J')}</div>
            )}
          </div>
        )}
      </div>
      {materials.length > 0 && (
        <div className={styles.materialSummary}>
          <div className={styles.materialTitle}>所需材料</div>
          <div className={styles.materialList}>
            {materials.map(({key, item, count}) => (
              <div className={styles.materialItem} key={key}>
                <Slot item={item} />
                <span><ItemName name={item.name} /> × {count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function RecipeViewer({recipe}: {recipe: Recipe}): ReactNode {
  if (recipe.type === 'table') {
    return <TableRecipeViewer recipe={recipe} />;
  }
  let grid: ReactNode;
  switch (recipe.type) {
    case 'shaped':
      grid = <ShapedGrid recipe={recipe} />;
      break;
    case 'shapeless':
      grid = <ShapelessGrid recipe={recipe} />;
      break;
    case 'furnace':
      grid = <Furnace recipe={recipe} />;
      break;
  }
  const hasMeta = recipe.time != null || recipe.energy != null;
  const machineOnTop = !!recipe.machine && recipe.machinePosition === 'top';
  const machine = recipe.machine && (
    <div className={styles.machine}>
      <Slot item={resolveMachine(recipe.machine)} />
    </div>
  );
  return (
    <div className={machineOnTop ? styles.recipeStacked : styles.recipe}>
      {machineOnTop && machine}
      <div className={styles.recipeMain}>
        {!machineOnTop && machine}
        {grid}
        <div className={styles.arrow}>→</div>
        <div className={styles.result}>
          <Slot item={resolveStack(recipe.result)} />
          {hasMeta && (
            <div className={styles.meta}>
              {recipe.time != null && (
                <div>耗时 {formatMeta(recipe.time, 's')}</div>
              )}
              {recipe.energy != null && (
                <div>耗电 {formatMeta(recipe.energy, 'J')}</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
