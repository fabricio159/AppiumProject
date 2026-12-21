

export function expectSorted(valuesList, order = "Asc") {
    const sorted = valuesList.sort((a, b) => order == "Asc" ? a - b : b - a);
    expect(sorted).toEqual(sorted);
}