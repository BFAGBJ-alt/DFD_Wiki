import type {RecipeMeta, TableLayout} from '@site/src/components/RecipeViewer/types';
import type {AnySizeShapedRecipe} from '@site/src/components/RecipeViewer/types';

/**
 * 非标准合成表：声明区域尺寸，再按位置列出输入格、输出格和箭头格。
 *
 * 位置支持两种写法：
 * - 行优先序号（从 1 开始）：序号 = (行 - 1) × columns + 列
 * - `"行,列"` 坐标（从 1 开始）：如 `'4,5'` 表示第 4 行第 5 列
 */

/**
 * 仪式之手台面（声明 6 行 × 9 列）。
 *
 * 输入格共 9 个，按从左到右、从上到下排列：
 *   第 2 行：第 3、5、7 列
 *   第 3 行：第 3、7 列
 *   第 4 行：第 3、7 列
 *   第 5 行：第 3、7 列
 * 输出格：第 4 行第 5 列（序号 32）
 * 四个箭头分别从上下左右指向输出格。
 *
 * 实际渲染时会裁剪到 4 行 × 5 列（第 2–5 行、第 3–7 列）。
 */
export const 仪式之手台面: TableLayout = {
  rows: 6,
  columns: 9,
  // 两种写法等价：这里输入格用序号，输出格和箭头用坐标
  inputs: [12, 13, 14, 15, 16, 21, 25, 30, 34],
  outputs: ['4,5'],
  arrows: {'3,5': 'down'},
};
export const 虚相台面: TableLayout = {
  rows: 6,
  columns: 9,
  // 两种写法等价：这里输入格用序号，输出格和箭头用坐标
  inputs: [10, 11, 12, 13, 14, 15, 16],
  outputs: ['4,4'],
  arrows: {'3,4': 'down'},
};

/**
 * 仪式之手配方的总开关：机器、机器位置、所需材料都由它统一控制。
 * 改这里，所有引用它的配方一起生效；单个配方仍可在后面单独覆盖。
 */
export const 仪式之手显示 = {
  machine: 'OT_仪式之手',
  machinePosition: 'left',
  showMaterials: false,
} satisfies Pick<RecipeMeta, 'machine' | 'machinePosition' | 'showMaterials'>;
export const 虚相显示 = {
  machine: 'OT_虚相物质操纵仪',
  machinePosition: 'left',
} satisfies Pick<RecipeMeta, 'machine' | 'machinePosition'>;
export const 造物者显示 = {
  machine: 'OT_造物者',
  machinePosition: 'left',
  showMaterials: false,
  type: 'shaped',
  rows: 4,
  columns: 4,
  resultRows: 1,
  resultColumns: 1,
} satisfies Pick<
  AnySizeShapedRecipe,
  | 'machine'
  | 'machinePosition'
  | 'showMaterials'
  | 'type'
  | 'rows'
  | 'columns'
  | 'resultRows'
  | 'resultColumns'
>;