import type {AnySizeShapedRecipe} from '@site/src/components/RecipeViewer/types';
// 混沌锭的配方
export const 混沌锭: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['ABCD','EFGH'],
    materials: {
      A: {id: 'OT_HG', count: 64},
      B: {id: 'OT_YSD', count: 64},
      C: {id: 'OT_YJD', count: 64},
      D: {id: 'OT_HYD', count: 16},
      E: {id: 'OT_GCD', count: 16},
      F: {id: 'OT_EJD', count: 32},
      G: {id: 'OT_YRC', count: 64},
      H: {id: 'OT_能量奇点', count: 20},
    },
    results: [
      {id: 'OT_混沌锭', count: 1},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 32,
    energy: 64,
    machine: 'OT_星穹炽烈锻天炉',
};
// 奇迹之锭的配方
export const 奇迹之锭: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['ABCD','E'],
    materials: {
      A: {id: 'OT_奇迹物质', count: 8},
      B: {id: 'OT_HXHJD', count: 64},
      C: {id: 'OT_SMWZ', count: 64},
      D: {id: 'OT_超维度空间立方', count: 2},
      E: {id: 'OT_能量奇点', count: 20}
    },
    results: [
      {id: 'OT_奇迹之锭', count: 1},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 12,
    energy: 24,
    machine: 'OT_星穹炽烈锻天炉',
};
// 本源锭的配方
export const 本源锭: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['ABCD','EFGH','IJK'],
    materials: {
      A: {id: 'OT_混沌锭', count: 4},
      B: {id: 'OT_奇迹之锭', count: 4},
      C: {id: 'OT_起源锭', count: 8},
      D: {id: 'OT_EJD', count: 48},
      E: {id: 'OT_GCD', count: 48},
      F: {id: 'OT_HYD', count: 48},
      G: {id: 'OT_HXHJD', count: 64},
      H: {id: 'OT_YSD', count: 64},
      I: {id: 'OT_HG', count: 64},
      J: {id: 'OT_本源织物', count: 1},
      K: {id: 'OT_能量奇点', count: 64},
    },
    results: [
      {id: 'OT_本源锭', count: 1},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 120,
    energy: 240,
    machine: 'OT_星穹炽烈锻天炉',
};
// 脉搏锭的配方
export const 脉搏锭: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['ABC'],
    materials: {
      A: {id: 'OT_魂钢奇点', count: 16},
      B: {id: 'OT_蕴生奇点', count: 16},
      C: {id: 'OT_蕴魔奇点', count: 8},
    },
    results: [
      {id: 'OT_脉搏锭', count: 1},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 0,
    energy: 2,
    machine: 'OT_星穹炽烈锻天炉',
};
// 辉光锭的配方
export const 辉光锭: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['AB'],
    materials: {
      A: {id: 'OT_耀金奇点', count: 32},
      B: {id: 'OT_蕴魔奇点', count: 8}
    },
    results: [
      {id: 'OT_辉光锭', count: 1},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 0,
    energy: 2,
    machine: 'OT_星穹炽烈锻天炉',
};
// 三界锭的配方
export const 三界锭: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['ABCD'],
    materials: {
      A: {id: 'OT_光炽奇点', count: 8},
      B: {id: 'OT_寒渊奇点', count: 8},
      C: {id: 'OT_厄劫奇点', count: 8},
      D: {id: 'OT_蕴魔奇点', count: 8}
    },
    results: [
      {id: 'OT_三界锭', count: 1},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 0,
    energy: 2,
    machine: 'OT_星穹炽烈锻天炉',
};