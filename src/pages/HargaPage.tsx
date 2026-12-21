import { useState } from 'react';
import { Check } from 'lucide-react';

export default function HargaPage() {
  const [chosen, setChosen] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <span className="font-mono text-xs uppercase tracking-wider text-[#EA580C]">
        Harga Transparan
      </span>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        Mulai gratis, bayar hanya saat tim bertumbuh.
      </h1>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-lg border border-[#E7E5E4] bg-white p-7">
          <div>
            <h2 className="text-xl font-bold">Gratis Selamanya</h2>
            <p className="mt-1 text-sm text-[#78716C]">Untuk individu dan tim kecil hingga 5 anggota.</p>
            <div className="mt-5 font-mono text-3xl font-bold">Rp 0</div>
            <ul className="mt-6 space-y-2.5 text-sm text-[#1C1917]">
              {['Dokumen & blok tanpa batas', 'Papan Kanban 3 proyek', 'Riwayat versi 14 hari'].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#EA580C]" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => setChosen('Gratis Selamanya')}
            className="mt-8 w-full rounded border border-[#E7E5E4] bg-[#F5F5F4] py-2.5 text-sm font-semibold text-[#1C1917] hover:border-[#1C1917]"
          >
            {chosen === 'Gratis Selamanya' ? 'Dipilih ✓' : 'Mulai Gratis'}
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[#1C1917] bg-[#F5F5F4] p-7">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Paket Tim</h2>
              <span className="rounded bg-[#EA580C] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                DIREKOMENDASIKAN
              </span>
            </div>
            <p className="mt-1 text-sm text-[#78716C]">Untuk tim produk & engineering kolaboratif.</p>
            <div className="mt-5 font-mono text-3xl font-bold">
              Rp 75.000 <span className="text-xs font-normal text-[#78716C]">/anggota/bln</span>
            </div>
            <ul className="mt-6 space-y-2.5 text-sm text-[#1C1917]">
              {[
                'Proyek & papan sprint tanpa batas',
                'Riwayat versi tak terbatas',
                'Izin granular per dokumen & tamu eksternal',
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#EA580C]" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            onClick={() => setChosen('Paket Tim')}
            className="mt-8 w-full rounded bg-[#1C1917] py-2.5 text-sm font-semibold text-white hover:bg-[#292524]"
          >
            {chosen === 'Paket Tim' ? 'Paket Tim Dipilih ✓' : 'Pilih Paket Tim'}
          </button>
        </div>
      </div>

      <div className="mt-10 border-y border-[#E7E5E4] py-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold">Butuh Enterprise On-Premise atau SSO SAML?</h3>
          <p className="text-sm text-[#78716C]">Tersedia deployment VPC privat dan SLA khusus untuk organisasi 100+ kursi.</p>
        </div>
        <button
          type="button"
          onClick={() => setChosen('Enterprise')}
          className="shrink-0 rounded border border-[#E7E5E4] bg-white px-4 py-2 text-xs font-semibold hover:border-[#1C1917]"
        >
          {chosen === 'Enterprise' ? 'Permintaan Dicatat ✓' : 'Hubungi Tim Enterprise'}
        </button>
      </div>
    </div>
  );
}
