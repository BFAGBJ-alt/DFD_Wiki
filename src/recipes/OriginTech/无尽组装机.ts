import type {AnySizeShapedRecipe} from '@site/src/components/RecipeViewer/types';
// 绚辉万象观星台
export const 绚辉万象观星台: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 3,
    resultRows:4,
    resultColumns: 3,
    pattern: ['ABC','D'],
    materials: {
      A: {id: 'OT_EJD', count: 8},
      B: {id: 'OT_DLB_3', count: 16},
      C: {id: 'OT_起源聚合装置'},
      D: {id: 'OT_ZMXKSJZ1'},
    },
    results: [
      {id: 'OT_绚辉万象观星台', count: 1},
    ],
    machine: 'OT_无尽组装机',
    time: 4,
    energy: 8000,
};
// 鸿蒙之眼
export const 鸿蒙之眼: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 3,
    resultRows:4,
    resultColumns: 3,
    pattern: ['ABC', 'DEF'],
    materials: {
      A: {id: 'OT_起源锭', count: 8},
      B: {id: 'OT_DLB_4', count: 16},
      C: {id: 'OT_模块化生产机IV'},
      D: {id: 'OT_昼夜仪'},
      E: {id: 'OT_YNAYZM'},
      F: {id: 'OT_DYHDZL'}
    },
    results: [
      {id: 'OT_鸿蒙之眼'}
    ],
    machine: 'OT_无尽组装机',
    time: 300,
    energy: 600000,
};
// 仪式之手
export const 仪式之手: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 4,
    columns: 3,
    resultRows:4,
    resultColumns: 3,
    pattern: ['ABC', 'D'],
    materials: {
      A: {id: 'OT_无尽组装机', count: 16},
      B: {id: 'OT_DLB_3', count: 16},
      C: {id: 'OT_起源聚合装置', count: 16},
      D: {id: 'OT_BLOOD', count: 64}
    },
    results: [
      {id: 'OT_仪式之手'}
    ],
    machine: 'OT_无尽组装机',
    time: 300,
    energy: 600000,
};