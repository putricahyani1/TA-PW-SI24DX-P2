"use client"
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from "next/image";

// foto kamar untuk kolom foto, bergantian sesuai id kost
const fotoKamar = [
  "/gambar/kamar-1.jpg",
  "/gambar/kamar-2.jpg",
  "/gambar/kamar-3.jpg",
];

// bentuk data kost sesuai tabel tb_kost
type Kost = {
  id_kost: number;
  nama_kost: string;
  alamat: string;
  deskripsi: string | null;
  fasilitas: string | null;
  noHp: string;
}

export default function ViewKostPage() {

  // state untuk menyimpan data kost dari API
  const [dataKost, setDataKost] = useState<Kost[]>([]);
  // state untuk status loading
  const [loading, setLoading] = useState(true);
  // state untuk kata kunci pencarian
  const [cari, setCari] = useState("");

  // ambil data waktu halaman pertama dibuka
  useEffect(() => {
    const ambilData = async () => {
      try {
        const res = await fetch("/api/kost");
        const hasil = await res.json();
        // data kost ada di hasil.data
        setDataKost(hasil.data ?? []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    ambilData();
  }, []);

  // fungsi hapus data kost, id dikirim lewat body sesuai API
  const handleHapus = async (id: number) => {
     // hapus kost berdasarkan id_kost
  const handleHapus = async (id: number) => {
    if (!confirm("Yakin ingin menghapus kost ini?")) return;

    const res = await fetch("/api/kost", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const hasil = await res.json();

    // kalau gagal, tampilkan pesan dari API
    if (!hasil.success) {
      alert(hasil.message);
      return;
    }

    // hapus data dari tampilan tanpa perlu muat ulang
    setDataKost(dataKost.filter((k) => k.id_kost !== id));
  };

    const res = await fetch("/api/kost", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    const hasil = await res.json();

    if (hasil.success) {
      // hapus juga dari tampilan tabel
      setDataKost(dataKost.filter((k) => k.id !== id));
    } else {
      alert(hasil.message);
    }
  }

  // filter data berdasarkan nama kost atau alamat
  const dataTampil = dataKost.filter((k) =>
    k.nama_kost.toLowerCase().includes(cari.toLowerCase()) ||
    k.alamat.toLowerCase().includes(cari.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F5F3E9] p-6">
      <div className="max-w-6xl mx-auto">

        {/* judul halaman */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-2xl font-bold text-[#24352F]">Daftar Kost</div>
          <Link href="/kost/add" className="btn bg-[#087F5B] hover:bg-[#066B4D] text-white border-none">Tambah Kost</Link>
        </div>

        {/* kolom pencarian */}
        <input type="text" placeholder="Cari nama kost atau alamat" maxLength={50}
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          className="input w-full sm:w-80 mb-4 bg-white border-gray-200 focus:outline-none focus:border-[#087F5B] focus:ring-2 focus:ring-[#20A879] transition-all duration-200" />

        {/* area tabel */}
        <div className="overflow-x-auto rounded-xl shadow bg-white">
          <table className="table">
            <thead className="bg-[#087F5B] text-white">
              <tr>
                <th>No</th> <th>Foto</th>
                <th>Nama Kost</th>
                <th>Alamat</th>
                <th>Fasilitas</th>
                <th>No HP</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr><td colSpan={6} className="text-center">Memuat data...</td></tr>
              )}
              {!loading && dataTampil.length === 0 && (
                <tr><td colSpan={6} className="text-center">Data kost tidak ditemukan</td></tr>
              )}
              {dataTampil.map((item, index) => (
              <tr key={item.id_kost} className="hover:bg-[#F0F7F3] transition-all duration-200">                  <td>{index + 1}</td>
                  <td>{item.nama_kost}</td>
                  <td>{item.alamat}</td>
                  <td>{item.fasilitas}</td>
                  <td>{item.noHp}</td>
                  <td>
  <Image
    src={fotoKamar[item.id_kost % fotoKamar.length]}
    alt={`Foto ${item.nama_kost}`}
    width={80}
    height={56}
    className="h-14 w-20 rounded-lg object-cover"
  />
</td>
                  <td>
                    <div className="flex gap-2">
                      <Link href={`/kost/edit?id=${item.id_kost}`} className="btn btn-sm btn-outline">Edit</Link>
                      <button onClick={() => handleHapus(item.id)} className="btn btn-sm btn-error text-white">Hapus</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}