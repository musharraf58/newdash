function HomePage() {
  const topics = [
    {
      title: 'Searching',
      description: 'Compare linear and binary search side by side.',
      metrics: ['O(n)', 'O(log n)'],
      accent: 'from-sky-400 to-blue-500'
    },
    {
      title: 'Sorting',
      description: 'Visualize Bubble, Selection, and Insertion sort.',
      metrics: ['O(n²)', 'In-place'],
      accent: 'from-violet-500 to-fuchsia-500'
    },
    {
      title: 'Stack & Queue',
      description: 'Explore LIFO and FIFO with live simulations.',
      metrics: ['RPN', 'Circular queue'],
      accent: 'from-emerald-400 to-teal-500'
    },
    {
      title: 'Linked List & Hashing',
      description: 'Pointer-based structures and collision handling.',
      metrics: ['Nodes', 'Chaining'],
      accent: 'from-amber-400 to-orange-500'
    }
  ];

  return (
    <>
      <section className="page-grid">
        <div className="section-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="section-title">Welcome to the DSA Dashboard</h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Interactive visualizations designed for explaining core data structures and
                algorithms in a classroom or presentation setting.
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="pill">Live animations</span>
              <span className="pill">Time &amp; space complexity</span>
            </div>
          </div>
          <div className="mt-2 grid gap-3 text-xs text-slate-500 dark:text-slate-400 md:grid-cols-2">
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">
                How to use this dashboard
              </p>
              <ul className="space-y-1.5">
                <li>• Use the sidebar to navigate between DSA topics.</li>
                <li>• Adjust speed sliders to control animation pace.</li>
                <li>• Highlight pseudocode lines while explaining steps.</li>
              </ul>
            </div>
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">
                Presentation-friendly design
              </p>
              <ul className="space-y-1.5">
                <li>• Dark/light mode for different projectors.</li>
                <li>• Clean spacing and readable typography.</li>
                <li>• Consistent visual language across topics.</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="section-card space-y-4">
          <p className="section-title">Complexity cheat sheet</p>
          <div className="mt-2 grid gap-3 text-xs text-slate-500 dark:text-slate-400 sm:grid-cols-2">
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">Searching</p>
              <p>Linear search: O(n) time, O(1) space.</p>
              <p>Binary search: O(log n) time, O(1) space (on sorted array).</p>
            </div>
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">Sorting</p>
              <p>Bubble, Selection, Insertion: O(n²) time, O(1) extra space.</p>
              <p>Best cases: Insertion sort can be O(n) on nearly sorted data.</p>
            </div>
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">Stack &amp; Queue</p>
              <p>Push / pop / enqueue / dequeue: O(1) time.</p>
              <p>Used in function calls, BFS/DFS, and scheduling.</p>
            </div>
            <div className="space-y-1.5">
              <p className="font-semibold text-slate-700 dark:text-slate-100">
                Linked List &amp; Hashing
              </p>
              <p>Linked list operations: O(1) at head, O(n) search.</p>
              <p>Hash table average: O(1) insert &amp; search with good hashing.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {topics.map((topic) => (
          <article key={topic.title} className="section-card space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                  {topic.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {topic.description}
                </p>
              </div>
              <div
                className={`h-10 w-10 rounded-xl bg-gradient-to-br ${topic.accent} shadow-md shadow-slate-900/20`}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {topic.metrics.map((metric) => (
                <span key={metric} className="pill">
                  {metric}
                </span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

export default HomePage;
