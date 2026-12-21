import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckSquare, Square } from 'lucide-react';

type ColId = 'todo' | 'doing' | 'done';

interface Subtask {
  id: string;
  label: string;
  checked: boolean;
}

interface TaskCard {
  id: string;
  tag: string;
  title: string;
  col: ColId;
  subtasks: Subtask[];
}

const INITIAL_TASKS: TaskCard[] = [
  {
    id: 'RK-101',
    tag: 'DOCS',
    title: 'Finalisasi RFC Arsitektur Auth v3',
    col: 'todo',
    subtasks: [
      { id: 's1', label: 'Review diagram token', checked: true },
      { id: 's2', label: 'Sign-off tim keamanan', checked: false },
    ],
  },
  {
    id: 'RK-102',
    tag: 'UI',
    title: 'Audit kontras komponen tabel laporan',
    col: 'doing',
    subtasks: [
      { id: 's3', label: 'Cek rasio WCAG AA', checked: true },
      { id: 's4', label: 'Uji tampilan 375px', checked: false },
    ],
  },
  {
    id: 'RK-103',
    tag: 'CORE',
    title: 'Optimasi sinkronisasi offline IndexedDB',
    col: 'done',
    subtasks: [
      { id: 's5', label: 'Benchmark 10k blok', checked: true },
    ],
  },
];

const COLUMNS: { id: ColId; label: string; next: ColId | null; nextLabel?: string }[] = [
  { id: 'todo', label: 'Akan Dikerjakan', next: 'doing', nextLabel: 'Mulai Kerjakan' },
  { id: 'doing', label: 'Proses', next: 'done', nextLabel: 'Tandai Selesai' },
  { id: 'done', label: 'Selesai', next: null },
];

export default function DemoPage() {
  const [tasks, setTasks] = useState<TaskCard[]>(INITIAL_TASKS);

  const moveCard = (taskId: string, nextCol: ColId) => {
    setTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, col: nextCol } : t)));
  };

  const toggleSubtask = (taskId: string, subId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id !== taskId
          ? t
          : {
              ...t,
              subtasks: t.subtasks.map((s) => (s.id === subId ? { ...s, checked: !s.checked } : s)),
            }
      )
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between border-b border-[#E7E5E4] pb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
            Mini Kanban Board
          </span>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">Sprint Mingguan Tim Produk</h1>
        </div>
        <span className="font-mono text-xs text-[#78716C]">Klik sub-task atau pindahkan kartu ke kolom berikutnya</span>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {COLUMNS.map((col) => {
          const colTasks = tasks.filter((t) => t.col === col.id);
          return (
            <div key={col.id} className="rounded-lg border border-[#E7E5E4] bg-[#F5F5F4] p-4 min-h-[260px]">
              <div className="flex items-center justify-between pb-3 border-b border-[#E7E5E4]">
                <h2 className="text-sm font-semibold text-[#1C1917]">{col.label}</h2>
                <span className="rounded bg-white px-2 py-0.5 font-mono text-xs text-[#78716C] border border-[#E7E5E4]">
                  {colTasks.length}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {colTasks.map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="vercel-card rounded p-4"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#78716C]">
                      <span>{task.id}</span>
                      <span className="rounded bg-[#F5F5F4] px-1.5 py-0.5 text-[#1C1917]">{task.tag}</span>
                    </div>
                    <h3 className="mt-2 text-sm font-semibold text-[#1C1917]">{task.title}</h3>

                    <div className="mt-3 space-y-1.5">
                      {task.subtasks.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => toggleSubtask(task.id, s.id)}
                          className="flex min-h-[32px] w-full items-center gap-2 text-left text-xs text-[#78716C] hover:text-[#1C1917]"
                        >
                          {s.checked ? (
                            <CheckSquare className="h-3.5 w-3.5 shrink-0 text-[#EA580C]" />
                          ) : (
                            <Square className="h-3.5 w-3.5 shrink-0" />
                          )}
                          <span className={s.checked ? 'line-through' : ''}>{s.label}</span>
                        </button>
                      ))}
                    </div>

                    {col.next && (
                      <button
                        type="button"
                        onClick={() => moveCard(task.id, col.next!)}
                        className="mt-4 inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded border border-[#E7E5E4] bg-[#F5F5F4] py-1.5 text-xs font-medium text-[#1C1917] hover:border-[#EA580C] hover:text-[#EA580C] active:scale-[0.98] transition-all"
                      >
                        {col.nextLabel}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
