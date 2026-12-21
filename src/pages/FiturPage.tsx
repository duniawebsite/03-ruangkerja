import { useState } from 'react';
import { motion } from 'framer-motion';

const TABS = [
  {
    id: 'docs',
    label: 'Dokumen Kolaboratif',
    title: 'Editor blok bebas distraksi dengan riwayat versi otomatis.',
    detail: 'Tulis spesifikasi produk, sematkan tabel keputusan, dan ekspor ke Markdown bersih dalam satu klik.',
  },
  {
    id: 'sprint',
    label: 'Papan Sprint',
    title: 'Alur tugas ringan yang terhubung langsung ke dokumen RFC.',
    detail: 'Tidak ada konfigurasi rumit. Setiap kartu tugas otomatis menautkan konteks keputusan dari halaman terkait.',
  },
  {
    id: 'kb',
    label: 'Basis Pengetahuan',
    title: 'Wiki internal yang tetap rapi meski tim bertambah 10x lipat.',
    detail: 'Penandaan pemilik dokumen dan pengingat review berkala menjaga SOP perusahaan selalu mutakhir.',
  },
  {
    id: 'search',
    label: 'Pencarian Instan',
    title: 'Indeks teks penuh lokal di bawah 15 milidetik.',
    detail: 'Cari judul, isi paragraf, hingga komentar tugas hanya dengan menekan ⌘K dari halaman mana pun.',
  },
];

const SHORTCUTS = [
  { keys: '⌘ + K', desc: 'Buka Command Palette & pencarian cepat' },
  { keys: '/', desc: 'Sisipkan blok tabel, kode, atau checklist' },
  { keys: 'C', desc: 'Buat kartu tugas baru di sprint aktif' },
];

export default function FiturPage() {
  const [active, setActive] = useState(TABS[0].id);
  const current = TABS.find((t) => t.id === active)!;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <span className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
        Fitur & Pintasan
      </span>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Dirancang untuk kecepatan keyboard.
      </h1>

      <div className="mt-8 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const isAct = active === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              className={`relative min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                isAct ? 'text-white' : 'border border-[#E7E5E4] bg-[#F5F5F4] text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              {isAct && (
                <motion.span
                  layoutId="rk-fitur-pill"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#1C1917]"
                />
              )}
              <span className="relative z-10">{t.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-lg border border-[#E7E5E4] bg-[#F5F5F4] p-8 min-h-[160px]">
          <motion.div
            key={current.id}
            initial={{ y: 6 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.18 }}
          >
            <h2 className="text-xl font-bold text-[#1C1917]">{current.title}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#78716C]">{current.detail}</p>
          </motion.div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {SHORTCUTS.map((s) => (
          <motion.div
            key={s.keys}
            whileHover={{ y: -3 }}
            className="vercel-card rounded-lg p-5"
          >
            <kbd className="kbd-cap inline-block rounded border border-[#E7E5E4] bg-[#F5F5F4] px-2.5 py-1 font-mono text-xs font-semibold text-[#1C1917]">
              {s.keys}
            </kbd>
            <p className="mt-3 text-sm text-[#78716C]">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
