function clone(arr) {
  return arr.map((x) => x);
}

export function bubbleSortSteps(input) {
  const arr = clone(input);
  const steps = [];
  const n = arr.length;
  let swapped;
  for (let i = 0; i < n - 1; i++) {
    swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({ type: 'compare', indices: [j, j + 1], array: clone(arr) });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        steps.push({ type: 'swap', indices: [j, j + 1], array: clone(arr) });
      }
    }
    if (!swapped) break;
  }
  return steps;
}

export function selectionSortSteps(input) {
  const arr = clone(input);
  const steps = [];
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      steps.push({ type: 'compare', indices: [minIdx, j], array: clone(arr) });
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      steps.push({ type: 'swap', indices: [i, minIdx], array: clone(arr) });
    }
  }
  return steps;
}

export function insertionSortSteps(input) {
  const arr = clone(input);
  const steps = [];
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      steps.push({ type: 'compare', indices: [j, j + 1], array: clone(arr) });
      arr[j + 1] = arr[j];
      steps.push({ type: 'shift', indices: [j, j + 1], array: clone(arr) });
      j--;
    }
    arr[j + 1] = key;
    steps.push({ type: 'insert', indices: [j + 1], array: clone(arr) });
  }
  return steps;
}

export const bubbleSortPseudocode = [
  'repeat:',
  '  swapped = false',
  '  for i from 0 to n - 2:',
  '    if arr[i] > arr[i+1]:',
  '      swap(arr[i], arr[i+1])',
  '      swapped = true',
  'until not swapped'
];

export const selectionSortPseudocode = [
  'for i from 0 to n - 2:',
  '  minIndex = i',
  '  for j from i+1 to n - 1:',
  '    if arr[j] < arr[minIndex]:',
  '      minIndex = j',
  '  swap(arr[i], arr[minIndex])'
];

export const insertionSortPseudocode = [
  'for i from 1 to n - 1:',
  '  key = arr[i]',
  '  j = i - 1',
  '  while j >= 0 and arr[j] > key:',
  '    arr[j+1] = arr[j]',
  '    j = j - 1',
  '  arr[j+1] = key'
];
