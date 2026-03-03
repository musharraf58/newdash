import { useState } from 'react';
import { createHashTable, insertWithChaining, simpleHash, hashingPseudocode } from '../algorithms/hashing.js';
import Button from '../components/Button.jsx';

function HashingPage() {
  const [table, setTable] = useState(() => createHashTable(7));
  const [key, setKey] = useState('apple');
  const [value, setValue] = useState('🍎');
  const [lastIndex, setLastIndex] = useState(null);

  const handleInsert = () => {
    const { table: nextTable, index } = insertWithChaining(table, key || 'key', value || 'value');
    setTable(nextTable);
    setLastIndex(index);
  };

  const handleReset = () => {
    setTable(createHashTable(7));
    setLastIndex(null);
  };

  return (
    <div className="space-y-5">
      <div className="section-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="section-title">Hashing &amp; Chaining</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Simple hash function with a small table to illustrate collisions and open hashing (chaining).
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 text-[11px]">
            <span className="pill">Average: O(1)</span>
            <span className="pill">Worst: O(n) with collisions</span>
          </div>
        </div>
      </div>

      <section className="page-grid">
        <div className="space-y-4">
          <div className="section-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Insert key-value pairs
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={key}
                  onChange={(e) => setKey(e.target.value)}
                  placeholder="Key"
                  className="min-w-[140px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Value"
                  className="min-w-[120px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm" onClick={handleInsert}>
                  Insert
                </Button>
                <Button variant="outline" size="sm" onClick={handleReset}>
                  Reset table
                </Button>
                {key && (
                  <span className="pill">
                    hash("{key}") = {simpleHash(key, table.length)}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="section-card space-y-3 text-xs text-slate-500 dark:text-slate-400">
            <p className="section-title text-sm">Collision example</p>
            <p>
              Because the table has only {table.length} buckets, many different keys may map to the same index.
              These keys are stored together in a chain (linked list) at that index.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="section-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Hash table (open hashing / chaining)
            </p>
            <div className="space-y-2 text-xs">
              {table.map((chain, index) => {
                const isHighlighted = index === lastIndex;
                return (
                  <div
                    key={index}
                    className={`flex items-center gap-3 rounded-xl border px-3 py-2 transition ${
                      isHighlighted
                        ? 'border-primary bg-primary/5 dark:border-primary/80 dark:bg-primary/15'
                        : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex w-16 flex-col items-center justify-center rounded-lg bg-slate-900 px-2 py-1 text-[10px] text-slate-100">
                      <span>index</span>
                      <span className="text-xs font-semibold">{index}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {chain.length === 0 && (
                        <span className="text-[11px] text-slate-400">empty</span>
                      )}
                      {chain.map((entry, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-1 rounded-full bg-slate-100 px-2 py-1 text-[11px] text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          <span className="font-semibold">{entry.key}</span>
                          <span className="text-slate-400">→</span>
                          <span>{entry.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="section-card space-y-3">
            <p className="section-title text-sm">Hashing pseudocode</p>
            <pre className="rounded-xl bg-slate-900/95 p-3 text-[11px] leading-relaxed text-slate-100 shadow-inner dark:bg-slate-950">
              {hashingPseudocode.map((line, i) => (
                <div key={i} className="rounded px-1 text-slate-300">
                  {line}
                </div>
              ))}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HashingPage;
