import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, FileText, CheckSquare } from 'lucide-react';

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-6xl border-x border-[#E7E5E4]">
      <div className="grid lg:grid-cols-12 border-b border-[#E7E5E4]">
        <motion.div
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-8 p-6 sm:p-14 border-b lg:border-b-0 lg:border-r border-[#E7E5E4]"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#EA580C]">
            Zero-Noise Workspace
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.06] tracking-tight text-[#1C1917] sm:text-5xl">
            Satu ruang tenang untuk dokumen, tugas, dan keputusan tim.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#78716C]">
            Singkirkan notifikasi berisik dan tab yang bertumpuk. RuangKerja menyatukan catatan
            arsitektur, papan sprint, dan keputusan produk dalam grid monokrom yang fokus.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row max-w-md">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="nama@perusahaan.id"
              className="min-h-[44px] flex-1 rounded border border-[#E7E5E4] bg-[#F5F5F4] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#1C1917] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded bg-[#1C1917] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#292524] active:scale-[0.98] transition-all"
            >
              Buat Ruang
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 inline-flex items-center gap-2 rounded border border-[#EA580C]/40 bg-[#FFF7ED] px-3.5 py-2 font-mono text-xs text-[#EA580C]"
            >
              <Check className="h-4 w-4" />
              Undangan workspace dikirim ke {email} — siap pakai dalam 10 detik.
            </motion.div>
          )}

          {/* Live Notion-like interactive RFC snippet */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-10 vercel-card rounded-lg p-5"
          >
            <div className="flex items-center justify-between border-b border-[#E7E5E4] pb-3 text-xs">
              <div className="flex items-center gap-2 font-mono text-[#78716C]">
                <FileText className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>RFC-014 / Arsitektur Sinkronisasi</span>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded bg-[#FFF7ED] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#EA580C]">
                LIVE SYNC
              </span>
            </div>
            <div className="mt-3.5 space-y-2 text-xs text-[#1C1917]">
              <div className="flex items-center gap-2">
                <CheckSquare className="h-3.5 w-3.5 text-[#EA580C]" />
                <span className="line-through text-[#78716C]">Migrasi skema catatan ke blok CRDT lokal</span>
              </div>
              <div className="flex items-center gap-2">
                <motion.span
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="h-2 w-2 rounded-full bg-[#EA580C]"
                />
                <span className="font-medium">Raka sedang meninjau catatan sprint Q4...</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="lg:col-span-4 bg-[#F5F5F4] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#78716C]">
              Akses Cepat
            </p>
            <div className="mt-4 space-y-3">
              {[
                { title: 'Mini Kanban Board', desc: 'Pindah kartu & centang sub-task', to: '/demo' },
                { title: 'Pintasan Keyboard', desc: 'Navigasi penuh tanpa mouse', to: '/fitur' },
                { title: 'Manifesto Desain', desc: 'Filosofi kerja tenang kami', to: '/tentang' },
              ].map((item) => (
                <motion.div key={item.to} whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
                  <Link
                    to={item.to}
                    className="vercel-card block rounded p-4 hover:ring-1 hover:ring-[#1C1917] transition-all"
                  >
                    <div className="text-sm font-semibold text-[#1C1917]">{item.title}</div>
                    <div className="mt-0.5 text-xs text-[#78716C]">{item.desc}</div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="mt-8 font-mono text-[11px] text-[#78716C]">
            100% lokal-first sync • 0ms input lag • Tekan ⌘K
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E7E5E4]">
        {[
          { k: '01', t: 'Struktur Grid Ketat', d: 'Setiap dokumen dan tugas berada di hierarki yang dapat diprediksi.' },
          { k: '02', t: 'Pintasan Keyboard Penuh', d: 'Tekan ⌘K untuk melompat ke catatan, sprint, atau anggota tim.' },
          { k: '03', t: 'Tanpa Distraksi Visual', d: 'Palet batu hangat dan tipografi bersih menjaga fokus membaca.' },
        ].map((c, idx) => (
          <motion.div
            key={c.k}
            initial={{ y: 8 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.28, delay: idx * 0.06 }}
            className="p-8 hover:bg-[#F5F5F4]/60 transition-colors"
          >
            <span className="font-mono text-xs text-[#EA580C]">{c.k}</span>
            <h2 className="mt-2 text-lg font-semibold text-[#1C1917]">{c.t}</h2>
            <p className="mt-1.5 text-sm text-[#78716C]">{c.d}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
