export function simpleHash(key, buckets = 7) {
  let hash = 0;
  const str = String(key);
  for (let i = 0; i < str.length; i++) {
    hash = (hash + str.charCodeAt(i)) % buckets;
  }
  return hash;
}

export function insertWithChaining(table, key, value) {
  const buckets = table.length;
  const index = simpleHash(key, buckets);
  const chain = [...table[index]];
  chain.push({ key, value });
  const next = table.map((c, i) => (i === index ? chain : c));
  return { table: next, index };
}

export function createHashTable(buckets = 7) {
  return new Array(buckets).fill(null).map(() => []);
}

export const hashingPseudocode = [
  'function hash(key):',
  '  h = 0',
  '  for each character c in key:',
  '    h = (h + code(c)) mod buckets',
  '  return h',
  '',
  'function insert(key, value):',
  '  index = hash(key)',
  '  table[index].append((key, value))  // chaining'
];

