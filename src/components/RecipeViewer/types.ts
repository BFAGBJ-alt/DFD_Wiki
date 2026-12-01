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
   * 需要使用的机器，显示在九宫格左侧。
   * 可写机器表（src/data/machines.ts）里的 id，或完整的 ItemStack。
   */
  machine?: ItemStack | string;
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

export type Recipe = ShapedRecipe | ShapelessRecipe | FurnaceRecipe;
