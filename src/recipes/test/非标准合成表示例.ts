import type {TableRecipe} from '@site/src/components/RecipeViewer/types';
import {仪式之手台面} from '@site/src/recipes/table';

/**
 * 非标准合成表示例：机器在左侧 + 显示所需材料。
 *
 * pattern 里的字符按输入格顺序（从左到右、从上到下）依次填入，
 * 因此 A → 12（第 2 行第 3 列）、B → 14、……、I → 43。
 */
export const 测试仪式之手: TableRecipe = {
  type: 'table',
  table: 仪式之手台面,
  pattern: ['ABCDEFGHI'],
  materials: {
    A: {id: 'OT_恒星炎炀锻炉', count: 16},
    B: {id: 'OT_GCD', count: 64},
    C: {id: 'OT_DLB_3', count: 16},
    D: {id: 'OT_JXMD', count: 16},
    E: {id: 'OT_KCXKZ'},
    F: {id: 'OT_无尽组装机', count: 32},
    G: {id: 'OT_EJD', count: 64},
    H: {id: 'OT_DLB_3', count: 22},
    I: {id: 'OT_JXJQKJ', count: 32},
  },
  results: [{id: 'OT_混沌编织者'}],
  machine: 'OT_仪式之手',
  machinePosition: 'left',
  time: 0,
  energy: 1145000,
};

/** 机器显示在第一行 */
export const 测试仪式之手_机器置顶: TableRecipe = {
  ...测试仪式之手,
  machinePosition: 'top',
};

/** 隐藏所需材料 */
export const 测试仪式之手_隐藏材料: TableRecipe = {
  ...测试仪式之手,
  showMaterials: false,
};
