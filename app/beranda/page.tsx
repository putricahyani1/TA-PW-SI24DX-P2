"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

// bentuk data kost sesuai tabel tb_kost
type Kost = {
  id_kost: number;
  nama_kost: string;
  alamat: string;
  deskripsi: string | null;
  fasilitas: string | null;
  noHp: string;
};

// foto kamar untuk kartu kost
const fotoKamar = [
  "/gambar/kamar-1.jpg",
  "/gambar/kamar-2.jpg",
  "/gambar/kamar-3.jpg",
];

// data statis untuk section keunggulan
const keunggulan = [
  { ikon: "🔑", judul: "Proses Mudah", teks: "Cari dan pesan kost tanpa ribet" },
  { ikon: "🛡️", judul: "Data Terjamin", teks: "Informasi kost jelas dan terverifikasi" },
  { ikon: "💬", judul: "Hubungi Langsung", teks: "Nomor pemilik kost tersedia" },
  { ikon: "🏡", judul: "Nyaman Dihuni", teks: "Fasilitas lengkap untuk mahasiswa" },
];

const langkah = [
  { no: "01", judul: "Cari Kost", teks: "Lihat daftar kost sesuai lokasi dan fasilitas." },
  { no: "02", judul: "Pilih Kamar", teks: "Cek kamar yang tersedia beserta harganya." },
  { no: "03", judul: "Booking", teks: "Pesan kamar langsung lewat sistem." },
  { no: "04", judul: "Tinggal", teks: "Siap pindah dan mulai menghuni." },
];

const testimoni = [
  { nama: "Rani", asal: "Mahasiswa SI", isi: "Cari kost jadi cepat banget, semua info ada di satu tempat." },
  { nama: "Dimas", asal: "Mahasiswa TI", isi: "Fasilitasnya kelihatan jelas, jadi nggak salah pilih kamar." },
  { nama: "Sinta", asal: "Mahasiswa MI", isi: "Bisa langsung hubungi pemilik kost, praktis sekali." },
];

export default function BerandaPage() {
  // state untuk data kost dari API
  const [dataKost, setDataKost] = useState<Kost[]>([]);
  // state untuk status loading
  const [loading, setLoading] = useState(true);
  // state untuk buka tutup menu di layar kecil
  const [menuBuka, setMenuBuka] = useState(false);
  // state untuk kata kunci pencarian
  const [cari, setCari] = useState("");

  // ambil data kost waktu halaman dibuka
  useEffect(() => {
    const ambilData = async () => {
      try {
        const res = await fetch("/api/kost");
        const hasil = await res.json();
        if (hasil.success) {
          setDataKost(hasil.data);
        }
      } catch (error) {
        console.error("Gagal mengambil data kost", error);
      } finally {
        setLoading(false);
      }
    };
    ambilData();
  }, []);

  // filter kost berdasarkan nama atau alamat
  const dataTampil = dataKost.filter(
    (item) =>
      item.nama_kost.toLowerCase().includes(cari.toLowerCase()) ||
      item.alamat.toLowerCase().includes(cari.toLowerCase())
  );

  // tampilkan 4 kost saja di beranda
  const kostPilihan = dataTampil.slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#f6f8fc] text-[#0a1230]">
      {/* NAVBAR */}
      <header className="sticky top-0 z-20 bg-[#0a1230]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/beranda" className="flex items-center gap-2">
            <Image
              src="/logo%20web.jpg"
              alt="Logo P-KOST"
              width={56}
              height={56}
              className="rounded-lg"
            />
            <span className="text-xl font-bold text-white">
              P-<span className="text-[#22c3f5]">KOST</span>
            </span>
          </Link>
          <div className="hidden gap-8 text-sm text-slate-300 md:flex">
            <Link href="/beranda" className="text-[#22c3f5]">Beranda</Link>
            <Link href="/kost/view" className="hover:text-white">Kost</Link>
            <Link href="/kamar/view" className="hover:text-white">Kamar</Link>
            <a href="#cara-kerja" className="hover:text-white">Cara Kerja</a>
          </div>
          <Link
            href="/kost/add"
            className="hidden rounded-lg bg-[#22c3f5] px-4 py-2 text-sm font-semibold text-[#0a1230] hover:opacity-90 md:block"
          >
            Tambah Kost
          </Link>

          {/* tombol menu untuk layar kecil */}
          <button
            onClick={() => setMenuBuka(!menuBuka)}
            className="text-2xl text-white md:hidden"
          >
            {menuBuka ? "✕" : "☰"}
          </button>
        </nav>

        {menuBuka && (
          <div className="flex flex-col gap-4 border-t border-slate-700 px-6 py-4 text-sm text-slate-300 md:hidden">
            <Link href="/beranda" className="text-[#22c3f5]">Beranda</Link>
            <Link href="/kost/view">Kost</Link>
            <Link href="/kamar/view">Kamar</Link>
            <a href="#cara-kerja" onClick={() => setMenuBuka(false)}>Cara Kerja</a>
            <Link href="/kost/add" className="font-semibold text-[#22c3f5]">+ Tambah Kost</Link>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="bg-gradient-to-br from-[#0a1230] via-[#121d45] to-[#1b2a66] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">
                    <div>             {/* kolom cari cepat */}
            <div className="mt-8 flex max-w-md overflow-hidden rounded-xl bg-white p-1.5 shadow-lg">
              <input
                type="text"
                value={cari}
                onChange={(e) => setCari(e.target.value)}
                placeholder="Cari nama kost atau alamat..."
                className="w-full px-4 py-2 text-sm text-[#0a1230] outline-none"
              />
              <a
                href="#pilihan-kost"
                className="rounded-lg bg-[#0a1230] px-5 py-2 text-sm font-semibold text-white hover:bg-[#121d45]"
              >
                Cari
              </a>
            </div>
            <span className="inline-block rounded-full border border-[#22c3f5]/40 bg-[#22c3f5]/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-[#22c3f5]">
              Living &amp; Co-Stay
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight lg:text-5xl">
              Temukan Kost Yang Terasa{" "}
              <span className="text-[#22c3f5]">Seperti Rumah.</span>
            </h1>
            <p className="mt-5 max-w-md text-slate-300">
              P-KOST membantu kamu mencari, memilih, dan memesan kamar kost dengan
              informasi yang lengkap dan jelas.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/kost/view"
                className="rounded-lg bg-[#22c3f5] px-6 py-3 font-semibold text-[#0a1230] hover:opacity-90"
              >
                Lihat Daftar Kost
              </Link>
              <Link
                href="/kamar/view"
                className="rounded-lg border border-slate-500 px-6 py-3 font-semibold hover:bg-white/10"
              >
                Lihat Kamar
              </Link>
            </div>
          </div>

          {/* foto hero */}
          <div className="relative hidden h-[26rem] md:block">
            <Image
              src="/gambar/hero-kost.jpg"
              alt="Kamar kost yang nyaman"
              fill
              priority
              sizes="50vw"
              className="rounded-3xl object-cover"
            />
              <div className="absolute bottom-4 left-4 rounded-2xl bg-white px-5 py-3 text-[#0a1230] shadow-xl">
              <p className="text-2xl font-bold">{dataKost.length}</p>
              <p className="text-xs text-slate-500">Kost terdaftar</p>
            </div>
          </div>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="bg-[#121d45] text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 sm:grid-cols-2 md:grid-cols-4">
          {keunggulan.map((item) => (
            <div key={item.judul} className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#22c3f5]/15 text-2xl">
                {item.ikon}
              </span>
              <div>
                <p className="text-sm font-semibold">{item.judul}</p>
                <p className="text-xs text-slate-400">{item.teks}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* KOST PILIHAN */}
      <section className="mx-auto max-w-6xl px-6 py-16">
      <section id="pilihan-kost" className="mx-auto max-w-6xl px-6 py-16"></section>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#7b5cf5]">
              Pilihan Kost
            </p>
            <h2 className="text-3xl font-bold">Temukan Kost Yang Cocok</h2>
          </div>
          <Link href="/kost/view" className="text-sm font-semibold text-[#7b5cf5] hover:underline">
            Lihat semua →
          </Link>
        </div>

        <input
          type="text"
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder="Cari nama kost atau alamat..."
          className="mb-8 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#22c3f5]"
        />

        {loading ? (
          <p className="text-slate-500">Memuat data kost...</p>
        ) : kostPilihan.length === 0 ? (
          <p className="rounded-xl bg-white p-8 text-center text-slate-500">
            {cari !== "" ? (
              "Kost yang kamu cari tidak ditemukan."
            ) : (
              <>
                Belum ada data kost. Yuk{" "}
                <Link href="/kost/add" className="font-semibold text-[#7b5cf5]">
                  tambah kost
                </Link>{" "}
                dulu.
              </>
            )}
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {kostPilihan.map((item) => (
              <div
                key={item.id_kost}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* foto kamar, bergantian sesuai id kost */}
                <div className="relative h-36 overflow-hidden">
                  <Image
                    src={fotoKamar[item.id_kost % fotoKamar.length]}
                    alt={`Kamar ${item.nama_kost}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#0a1230]">
                    {item.nama_kost}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold">{item.nama_kost}</h3>
                  <p className="mt-1 text-sm text-slate-500">📍 {item.alamat}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {(item.fasilitas ?? "")
                      .split(",")
                      .filter((f) => f.trim() !== "" && f.trim() !== "-")
                      .map((f) => (
                        <span
                          key={f}
                          className="rounded-full bg-[#f6f8fc] px-2 py-0.5 text-xs text-[#121d45]"
                        >
                          {f.trim()}
                        </span>
                      ))}
                  </div>
                  <p className="mt-3 text-sm text-slate-500">📞 {item.noHp}</p>
                  <Link
                    href={`/kost/edit?id=${item.id_kost}`}
                    className="mt-4 block rounded-lg bg-[#0a1230] py-2 text-center text-sm font-semibold text-white hover:bg-[#121d45]"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* BANNER */}
      <section className="bg-gradient-to-r from-[#0a1230] to-[#1b2a66] text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#22c3f5]">
              Untuk Pemilik Kost
            </p>
            <h2 className="mt-2 text-3xl font-bold">Punya Kost? Daftarkan Sekarang.</h2>
            <p className="mt-2 max-w-lg text-slate-300">
              Kelola data kost dan kamar dengan mudah, calon penghuni bisa langsung melihatnya.
            </p>
          </div>
          <Link
            href="/kost/add"
            className="rounded-lg bg-[#22c3f5] px-6 py-3 font-semibold text-[#0a1230] hover:opacity-90"
          >
            Daftarkan Kost
          </Link>
        </div>
      </section>

      {/* CARA KERJA */}
      <section id="cara-kerja" className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-[#7b5cf5]">Cara Kerja</p>
        <h2 className="mb-10 text-3xl font-bold">Dari Mencari Sampai Menghuni</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {langkah.map((item) => (
            <div key={item.no} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0a1230] text-lg font-bold text-[#22c3f5]">
                {item.no}
              </span>              <h3 className="mt-3 font-bold">{item.judul}</h3>
              <p className="mt-1 text-sm text-slate-500">{item.teks}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONI */}
      <section className="bg-[#121d45] py-16 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#22c3f5]">Testimoni</p>
          <h2 className="mb-10 text-3xl font-bold">Cerita Dari Penghuni</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {testimoni.map((item) => (
                            <div key={item.nama} className="rounded-2xl bg-[#0a1230] p-6">
                <p className="text-yellow-400">★★★★★</p>
                <p className="mt-3 text-slate-300">“{item.isi}”</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#22c3f5] font-bold text-[#0a1230]">
                    {item.nama.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{item.nama}</p>
                    <p className="text-xs text-slate-400">{item.asal}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0a1230] text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm md:flex-row">
          <p className="text-lg font-bold text-white">
            P-<span className="text-[#22c3f5]">KOST</span> Living &amp; Co-Stay
          </p>
          <p>© 2026 Tim TA-PW-SI24DX-P2. Universitas Teknokrat Indonesia.</p>
        </div>
      </footer>
    </div>
  );
}