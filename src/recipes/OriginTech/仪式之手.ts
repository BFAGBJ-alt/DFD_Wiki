import type {AnySizeShapedRecipe} from '@site/src/components/RecipeViewer/types';
// 星穹炽烈锻天炉的配方
export const 星穹炽烈锻天炉: AnySizeShapedRecipe = {
    type: 'shaped',
    rows: 3,
    columns: 3,
    pattern: ['ABC'],
    materials: {
      A: {id: 'OT_恒星炎炀锻炉', count: 16},
      B: {id: 'OT_GCD', count: 64},
      C: {id: 'OT_DLB_3', count: 16}
    },
    results: [
      {id: 'OT_星穹炽烈锻天炉', count: 1},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 0,
    energy: 1145000,
    machine: 'OT_仪式之手',
};
// 混沌编织者的配方
export const 混沌编织者: AnySizeShapedRecipe = {
    type: 'shaped',
    rows: 3,
    columns: 3,
    pattern: ['ABC','DEF','G'],
    materials: {
      A: {id: 'OT_JXMD', count: 16},
      B: {id: 'OT_KCXKZ', count: 1},
      C: {id: 'OT_无尽组装机', count: 32},
      D: {id: 'OT_恒星炎炀锻炉', count: 32},
      E: {id: 'OT_EJD', count: 64},
      F: {id: 'OT_DLB_3', count: 22},
      G: {id: 'OT_JXJQKJ', count: 32},
    },
    results: [
      {id: 'OT_混沌编织者', count: 1},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 0,
    energy: 1145000,
    machine: 'OT_仪式之手',
};
// 逆熵的配方
export const 逆熵物质重组矩阵: AnySizeShapedRecipe = {
    type: 'shaped',
    rows: 3,
    columns: 3,
    pattern: ['ABC','DEF','G'],
    materials: {
      A: {id: 'OT_二象织物', count: 2},
      B: {id: 'OT_本源锭', count: 1},
      C: {id: 'OT_高能置换器', count: 16},
      D: {id: 'OT_起源聚合装置', count: 16},
      E: {id: 'OT_恒星炎炀锻炉', count: 2},
      F: {id: 'OT_寰宇织物', count: 2},
      G: {id: 'OT_DLB_4', count: 8},
    },
    results: [
      {id: 'OT_逆熵物质重组矩阵', count: 1},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 0,
    energy: 1145000,
    machine: 'OT_仪式之手',
};