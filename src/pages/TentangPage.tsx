import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Mengapa RuangKerja tidak memakai banyak warna atau badge notifikasi?',
    a: 'Fokus kognitif membutuhkan permukaan visual yang tenang. Kami hanya memakai aksen terakota pada aksi atau status yang benar-benar butuh perhatian Anda.',
  },
  {
    q: 'Apakah catatan bisa diakses saat koneksi internet terputus?',
    a: 'Ya, seluruh halaman yang pernah dibuka tersimpan di cache lokal dan otomatis melakukan sinkronisasi begitu koneksi kembali.',
  },
  {
    q: 'Bisakah kami migrasi halaman dari Notion atau Markdown?',
    a: 'Bisa, cukup unggah arsip ZIP Markdown/CSV dan struktur folder akan dipertahankan otomatis.',
  },
];

export default function TentangPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <span className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
        Manifesto Desain Tenang
      </span>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Perangkat lunak kerja seharusnya menenangkan, bukan melelahkan.
      </h1>

      <div className="mt-6 rounded-lg border border-[#E7E5E4] bg-[#F5F5F4] p-6 text-sm leading-relaxed text-[#1C1917] space-y-3">
        <p>
          Sebagian besar alat kolaborasi modern meniru media sosial: penuh lencana merah, pop-up
          berisik, dan tata letak yang berubah-ubah. Akibatnya tim merasa sibuk, bukan produktif.
        </p>
        <p className="text-[#78716C]">
          RuangKerja dibangun di atas prinsip arsitektur tenang—tipografi jelas, garis grid presisi,
          dan kecepatan respon instan agar pikiran tim tertuju pada kualitas keputusan.
        </p>
      </div>

      <h2 className="mt-12 text-xl font-bold">Pertanyaan Umum</h2>
      <div className="mt-4 divide-y divide-[#E7E5E4] border-y border-[#E7E5E4]">
        {FAQS.map((f, i) => (
          <div key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(open === i ? null : i)}
              className="flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-[#1C1917]"
            >
              {f.q}
              <ChevronDown className={`h-4 w-4 shrink-0 text-[#78716C] transition-transform ${open === i ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <p className="pb-4 text-sm text-[#78716C]">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
