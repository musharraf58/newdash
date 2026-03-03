import { useState } from 'react';
import { insertAtBeginning, deleteNode, toArray } from '../algorithms/linkedList.js';
import Button from '../components/Button.jsx';

function LinkedListPage() {
  const [head, setHead] = useState(null);
  const [insertValue, setInsertValue] = useState('');
  const [deleteValue, setDeleteValue] = useState('');

  const handleInsert = () => {
    if (!insertValue.trim()) return;
    setHead((prev) => insertAtBeginning(prev, insertValue.trim()));
    setInsertValue('');
  };

  const handleDelete = () => {
    if (!deleteValue.trim()) return;
    setHead((prev) => deleteNode(prev, deleteValue.trim()));
    setDeleteValue('');
  };

  const values = toArray(head);

  return (
    <div className="space-y-5">
      <div className="section-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="section-title">Singly Linked List</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Pointer-based linear data structure where each node points to the next node.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 text-[11px]">
            <span className="pill">Insert at head: O(1)</span>
            <span className="pill">Delete by value: O(n)</span>
          </div>
        </div>
      </div>

      <section className="page-grid">
        <div className="space-y-4">
          <div className="section-card space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Operations
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={insertValue}
                  onChange={(e) => setInsertValue(e.target.value)}
                  placeholder="Value to insert at beginning"
                  className="min-w-[180px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <Button size="sm" onClick={handleInsert}>
                  Insert at beginning
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={deleteValue}
                  onChange={(e) => setDeleteValue(e.target.value)}
                  placeholder="Value to delete"
                  className="min-w-[180px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs text-slate-800 shadow-inner dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                />
                <Button variant="outline" size="sm" onClick={handleDelete}>
                  Delete node
                </Button>
              </div>
            </div>
          </div>

          <div className="section-card space-y-2 text-xs text-slate-500 dark:text-slate-400">
            <p className="section-title text-sm">Complexity</p>
            <ul className="mt-1 space-y-1.5">
              <li>• Inserting at the head is O(1) because no traversal is needed.</li>
              <li>• Searching or deleting by value requires O(n) time in the worst case.</li>
              <li>• Linked lists are efficient for frequent insertions/removals but have poor cache locality.</li>
            </ul>
          </div>
        </div>

        <div className="section-card space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Visual node connections
          </p>
          <div className="flex min-h-[180px] flex-wrap items-center gap-3 rounded-xl bg-slate-950/95 px-4 py-4 text-xs shadow-inner">
            {values.length === 0 && (
              <p className="text-[11px] text-slate-500">List is empty. Insert a node to begin.</p>
            )}
            {values.map((value, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="flex h-16 min-w-[90px] flex-col justify-between rounded-xl border border-sky-400/80 bg-slate-900/80 px-3 py-2 text-[11px] text-slate-100 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">{value}</span>
                    {index === 0 && (
                      <span className="rounded-full bg-sky-500/80 px-1.5 py-0.5 text-[9px] uppercase tracking-[0.16em] text-sky-50">
                        HEAD
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>next</span>
                    <span>{index === values.length - 1 ? 'null' : 'node'}</span>
                  </div>
                </div>
                {index < values.length - 1 && (
                  <div className="flex items-center">
                    <div className="h-[2px] w-6 bg-sky-500" />
                    <div className="ml-1 h-3 w-3 rotate-45 border-b-2 border-r-2 border-sky-500" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default LinkedListPage;
