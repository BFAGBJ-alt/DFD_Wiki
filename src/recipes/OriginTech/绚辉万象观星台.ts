import type {AnySizeShapedRecipe} from '@site/src/components/RecipeViewer/types';
// 起源锭的配方
export const 起源锭: AnySizeShapedRecipe = {
    type: 'shaped',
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