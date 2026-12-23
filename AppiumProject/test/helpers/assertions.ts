export function expectSorted(values: number[], order: 'Asc' | 'Desc' = 'Asc') {
  // Sort a copy: sort() reorders the array itself, so the original order would be lost
  const sorted = [...values].sort((a, b) => (order === 'Asc' ? a - b : b - a));
  expect(values).toEqual(sorted);
}
