import type {ResolvedItem} from '@site/src/data/items/index';

export type ItemStack = {
  /** 物品 id（从物品数据库解析名称/贴图），优先级低于直接写的字段 */
  id?: string;
  /** 物品贴图 URL（不填则用 id 解析） */
  texture?: string;
  /** 物品名称（不填则用 id 解析） */
  name?: string;
  /** 数量，默认 1 */
  count?: number;
};

export type ResolvedStack = ResolvedItem & {
  count?: number;
  /** 输出概率（百分比 0–100），仅产物槽位使用 */
  chance?: number;
  /** 主贴图缺失时尝试的方块贴图（由 block 字段推导） */
  fallbackTexture?: string | null;
};

/** 产物：与输入同样的自定义能力，另加输出概率 */
export type OutputStack = ItemStack & {
  /** 输出概率（百分比 0–100），不填表示 100% */
  chance?: number;
};

/** 配方附加信息（都不填则不显示） */
export type RecipeMeta = {
  /**
   * 需要使用的机器。
   * 可写机器表（src/data/machines.ts）里的 id，或完整的 ItemStack。
   */
  machine?: ItemStack | string;
  /**
   * 机器显示位置：
   * - `top`：显示在配方区域上方（第一行）
   * - `left`：显示在配方区域左侧
   * 默认值由各查看器决定：ShapedRecipeViewer 为 top，RecipeViewer 为 left。
   */
  machinePosition?: 'top' | 'left';
  /** 是否显示「所需材料」汇总，默认 true */
  showMaterials?: boolean;
  /** 耗时：数字按秒显示，字符串原样显示（如 '10s'、'1m20s'） */
  time?: string | number;
  /** 耗电量：数字按 J 显示，字符串原样显示（如 '200J'、'1k FE'） */
  energy?: string | number;
};

// shaped 工作台配方
export type ShapedRecipe = RecipeMeta & {
  type: 'shaped';
  pattern: string[];
  materials: Record<string, ItemStack>;
  result: ItemStack;
};

/** 任意行列的有序合成，供 ShapedRecipeViewer 使用 */
export type AnySizeShapedRecipe = Omit<ShapedRecipe, 'pattern' | 'result'> & {
  /** 输入网格；字符未出现的位置按空气处理 */
  pattern?: string[];
  /** 网格行数，默认取 pattern 的行数 */
  rows?: number;
  /** 网格列数，默认取 pattern 最长一行的长度 */
  columns?: number;
  /** 单个产物（兼容旧写法） */
  result?: ItemStack;
  /** 多产物，优先于 result；每项可单独设置概率 */
  results?: OutputStack[];
  /** 产物网格行数；与 resultColumns 一起决定产物按固定网格排布 */
  resultRows?: number;
  /** 产物网格列数；只给一个时另一个按产物数量推导 */
  resultColumns?: number;
};

// shapeless 工作台配方
export type ShapelessRecipe = RecipeMeta & {
  type: 'shapeless';
  ingredients: ItemStack[];
  result: ItemStack;
};

// 熔炉配方
export type FurnaceRecipe = RecipeMeta & {
  type: 'furnace';
  input: ItemStack;
  fuel?: ItemStack;
  result: ItemStack;
};

/** 非标准合成表里的箭头方向（箭头指向输出槽） */
export type TableArrowDir =
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'up-left'
  | 'up-right'
  | 'down-left'
  | 'down-right';

/**
 * 格子位置，两种写法都支持：
 * - 行优先序号（从 1 开始）：序号 = (行 - 1) × columns + 列
 * - `"行,列"` 坐标（从 1 开始），例如 `'4,5'` 表示第 4 行第 5 列
 */
export type TablePos = number | string;

/**
 * 非标准合成表：声明区域尺寸，再按位置列出输入格、输出格和箭头格。
 *
 * 渲染时自动裁剪到包含所有已声明格子的最小矩形。
 */
export type TableLayout = {
  /** 区域行数 */
  rows: number;
  /** 区域列数 */
  columns: number;
  /** 输入格位置（从左到右、从上到下排列） */
  inputs: TablePos[];
  /** 输出格位置（从左到右、从上到下排列） */
  outputs: TablePos[];
  /** 箭头格：位置 → 箭头方向（指向输出槽） */
  arrows?: Record<string, TableArrowDir>;
};

/**
 * 非标准合成表配方，用 TableRecipeViewer 渲染。
 *
 * 输入按 table.inputs 的顺序依次填入 pattern 里的字符（字符在 materials 里查物品），
 * 多余的字符舍去；输出按 table.outputs 的顺序依次填入 results，多余的舍去。
 */
export type TableRecipe = RecipeMeta & {
  type: 'table';
  table: TableLayout;
  /**
   * 输入字符序列，按输入格从左到右、从上到下依次填入。
   * 空格表示该格留空，字符数超过输入格数量时多余部分忽略。
   */
  pattern?: string[];
  /** 输入字符 → 物品 */
  materials?: Record<string, ItemStack>;
  /** 按输出格顺序依次填入的产物，多余部分忽略 */
  results?: OutputStack[];
};

export type Recipe =
  | ShapedRecipe
  | ShapelessRecipe
  | FurnaceRecipe
  | TableRecipe;
