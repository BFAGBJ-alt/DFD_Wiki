import type {AnySizeShapedRecipe} from '@site/src/components/RecipeViewer/types';
// 绚辉万象观星台
export const 宇宙碎块: AnySizeShapedRecipe = {
    type: 'shaped',
    showMaterials: false,
    rows: 1,
    columns: 1,
    resultRows:1,
    resultColumns: 8,
    pattern: ['A'],
    materials: {
      A: {id: 'OT_量子色动力学爆弹', count: 1}
    },
    results: [
      {id: 'OT_YZSK_1', count: 64},
      {id: 'OT_YZSK_2', count: 64},
      {id: 'OT_YZSK_3', count: 64},
      {id: 'OT_YZSK_4', count: 64},
      {id: 'OT_YZSK_5', count: 64},
      {id: 'OT_YZSK_6', count: 64},
      {id: 'OT_YZSK_MOMO', count: 64},
      {id: 'OT_时空', chance: 1},
    ],
    machine: 'OT_鸿蒙之眼',
    time: 15,
    energy: 30000000000,
};