import type {AnySizeShapedRecipe} from '@site/src/components/RecipeViewer/types';
// 二象织物的配方
export const 二象织物: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['ABCD','E'],
    materials: {
      A: {id: 'OT_HYD', count: 64},
      B: {id: 'OT_GCD', count: 64},
      C: {id: 'OT_BLCP', count: 64},
      D: {id: 'OT_LGLZ', count: 64},
      E: {id: 'OT_能量奇点', count: 32}
    },
    results: [
      {id: 'OT_二象织物', count: 2},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 60,
    energy: 120,
    machine: 'OT_混沌编织者',
};
// 寰宇织物的配方
export const 寰宇织物: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['ABCD','EF'],
    materials: {
      A: {id: 'OT_不屈意志', count: 8},
      B: {id: 'OT_HXHJD', count: 32},
      C: {id: 'OT_YRC', count: 64},
      D: {id: 'OT_合成概念', count: 16},
      E: {id: 'OT_量子色动力学爆弹', count: 4},
      F: {id: 'OT_能量奇点', count: 32}
    },
    results: [
      {id: 'OT_寰宇织物', count: 2},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 60,
    energy: 120,
    machine: 'OT_混沌编织者',
};
// 本源织物的配方
export const 本源织物: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 4,
    pattern: ['ABCD','EF'],
    materials: {
      A: {id: 'OT_时空', count: 8},
      B: {id: 'OT_起源锭', count: 3},
      C: {id: 'OT_维度立方', count: 9},
      D: {id: 'OT_ZZ', count: 16},
      E: {id: 'OT_量子色动力学爆弹', count: 4},
      F: {id: 'OT_能量奇点', count: 64}
    },
    results: [
      {id: 'OT_本源织物', count: 2},
    ],
    resultColumns: 1,
    resultRows:1,
    time: 60,
    energy: 120,
    machine: 'OT_混沌编织者',
};