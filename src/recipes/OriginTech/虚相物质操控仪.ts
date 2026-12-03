import type {TableRecipe} from '@site/src/components/RecipeViewer/types';
import {虚相台面, 虚相显示} from '@site/src/recipes/table';

// 星穹炽烈锻天炉的配方
export const 起源奇点: TableRecipe = {
    ...虚相显示,
    type: 'table',
    table: 虚相台面,
    pattern: ['AAAAAAA'],
    materials: {
      A: {id: 'OT_起源锭', count: 64}
    },
    results: [
      {id: 'OT_起源奇点', count: 1},
    ],
    time: 0,
    energy: 5000000,
};