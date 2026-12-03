import type {AnySizeShapedRecipe} from '@site/src/components/RecipeViewer/types';
// 起源锭的配方
export const 起源锭: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['ABCD','EFGH',"IJ"],
    materials: {
      A: {id: 'OT_合成概念', count: 12},
      B: {id: 'OT_维度立方', count: 1},
      C: {id: 'OT_零械主脑', count: 1},
      D: {id: 'OT_无缺星尘', count: 3},
      E: {id: 'OT_QYGK', count: 64},
      F: {id: 'OT_不屈意志', count: 4},
      G: {id: 'OT_奇迹物质', count: 1},
      H: {id: 'OT_飞仙之心', count: 1},
      I: {id: 'OT_元灵心核', count: 1},
      J: {id: 'OT_能量奇点', count: 8}
    },
    results: [
      {id: 'OT_起源锭', count: 2},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 6,
    energy: 720000,
    machine: 'OT_绚辉万象观星台',
};
// 创造主机的配方
export const 创造主机: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['ABCD','EFGH',"IJKL",'MNOP'],
    materials: {
      A: {id: 'OT_起源锭', count: 64},
      B: {id: 'OT_ZZ', count: 64},
      C: {id: 'OT_DLB_1', count: 64},
      D: {id: 'OT_DLB_2', count: 64},
      E: {id: 'OT_DLB_3', count: 64},
      F: {id: 'OT_DLB_4', count: 64},
      G: {id: 'OT_时空', count: 64},
      H: {id: 'OT_超维度空间立方', count: 64},
      I: {id: 'INFINITY_SINGULARITY', count: 64},
      J: {id: 'INFINITY_CAPACITOR', count: 64},
      K: {id: 'MOMOTECH_RULE_STAR', count: 64},
      L: {id: 'OT_起源奇点', count: 4},
      M: {id: 'OT_梦想本源', count: 4},
      N: {id: 'OT_始', count: 16},
      O: {id: 'OT_终', count: 16},
      P: {id: 'OT_二律背反', count: 8},
    },
    results: [
      {id: 'OT_创造主机', count: 1},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 10800,
    energy: 1296000000,
    machine: 'OT_绚辉万象观星台',
};