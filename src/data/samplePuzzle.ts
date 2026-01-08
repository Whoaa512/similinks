import type { Puzzle } from '../types';

export const samplePuzzle: Puzzle = {
  id: 'sample-001',
  difficulty: 'easy',
  groups: [
    {
      id: 'types-of-bread',
      theme: 'Types of bread',
      tier: 1,
      items: ['SOURDOUGH', 'BAGUETTE', 'CIABATTA', 'BRIOCHE'],
    },
    {
      id: 'programming-languages',
      theme: 'Programming languages',
      tier: 2,
      items: ['PYTHON', 'RUST', 'JAVA', 'SWIFT'],
    },
    {
      id: 'greek-letters',
      theme: 'Greek letters',
      tier: 3,
      items: ['ALPHA', 'BETA', 'DELTA', 'OMEGA'],
    },
    {
      id: 'wordplay-ball',
      theme: '___ BALL',
      tier: 4,
      items: ['BASKET', 'FOOT', 'BASE', 'VOLLEY'],
    },
  ],
};
