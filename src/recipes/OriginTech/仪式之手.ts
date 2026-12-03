import type {TableRecipe} from '@site/src/components/RecipeViewer/types';
import {仪式之手台面, 仪式之手显示} from '@site/src/recipes/table';

// 星穹炽烈锻天炉的配方
export const 星穹炽烈锻天炉: TableRecipe = {
    ...仪式之手显示,
    type: 'table',
    table: 仪式之手台面,
    pattern: ['ABC'],
    materials: {
      A: {id: 'OT_恒星炎炀锻炉', count: 16},
      B: {id: 'OT_GCD', count: 64},
      C: {id: 'OT_DLB_3', count: 16}
    },
    results: [
      {id: 'OT_星穹炽烈锻天炉', count: 1},
    ],
    time: 0,
    energy: 1145000,
};
// 混沌编织者的配方
export const 混沌编织者: TableRecipe = {
    ...仪式之手显示,
    type: 'table',
    table: 仪式之手台面,
    pattern: ['ABCDEFG'],
    materials: {
      A: {id: 'OT_无尽组装机', count: 32},
      B: {id: 'OT_恒星炎炀锻炉', count: 32},
      C: {id: 'OT_EJD', count: 64},
      D: {id: 'OT_DLB_3', count: 22},
      E: {id: 'OT_JXJQKJ', count: 32},
      F: {id: 'OT_JXMD', count: 16},
      G: {id: 'OT_KCXKZ', count: 1},
    },
    results: [
      {id: 'OT_混沌编织者', count: 1},
    ],
    time: 0,
    energy: 1145000,
};
// 逆熵的配方
export const 逆熵物质重组矩阵: TableRecipe = {
    ...仪式之手显示,
    type: 'table',
    table: 仪式之手台面,
    pattern: ['ABCDEFG'],
    materials: {
      A: {id: 'OT_高能置换器', count: 16},
      B: {id: 'OT_起源聚合装置', count: 16},
      C: {id: 'OT_恒星炎炀锻炉', count: 2},
      D: {id: 'OT_寰宇织物', count: 2},
      E: {id: 'OT_DLB_4', count: 8},
      F: {id: 'OT_二象织物', count: 2},
      G: {id: 'OT_本源锭', count: 1},
    },
    results: [
      {id: 'OT_逆熵物质重组矩阵', count: 1},
    ],
    time: 0,
    energy: 1145000,
};
// 始源 造物者的配方
export const 造物者: TableRecipe = {
    ...仪式之手显示,
    type: 'table',
    table: 仪式之手台面,
    pattern: ['ABCD'],
    materials: {
      A: {id: 'OT_混沌编织者', count: 2},
      B: {id: 'OT_星穹炽烈锻天炉', count: 2},
      C: {id: 'OT_逆熵物质重组矩阵', count: 2},
      D: {id: 'OT_能量奇点', count: 64}
    },
    results: [
      {id: 'OT_造物者', count: 1},
    ],
    time: 0,
    energy: 1145000,
};
// 苍白王座的配方
export const 苍白王座: TableRecipe = {
    ...仪式之手显示,
    type: 'table',
    table: 仪式之手台面,
    pattern: ['ABCD'],
    materials: {
      A: {id: 'OT_脉搏锭', count: 8},
      B: {id: 'OT_辉光锭', count: 8},
      C: {id: 'OT_三界锭', count: 4},
      D: {id: 'OT_能量奇点', count: 64}
    },
    results: [
      {id: 'OT_苍白王座', count: 1},
    ],
    time: 0,
    energy: 1145000,
};
// 虚相物质操纵仪的配方
export const 虚相物质操纵仪: TableRecipe = {
    ...仪式之手显示,
    type: 'table',
    table: 仪式之手台面,
    pattern: ['ABCDE'],
    materials: {
      A: {id: 'OT_位面矿机', count: 32},
      B: {id: 'OT_JXJQKJ', count: 64},
      C: {id: 'OT_DLB_3', count: 16},
      D: {id: 'OT_KFSCQ_2', count: 16},
      E: {id: 'OT_能量奇点', count: 64}
    },
    results: [
      {id: 'OT_虚相物质操纵仪', count: 1},
    ],
    time: 0,
    energy: 1145000,
};
