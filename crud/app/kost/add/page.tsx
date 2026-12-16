"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function AddKostPage() {

  // untuk pindah halaman setelah data tersimpan
  const router = useRouter();

  // state untuk tiap input
  const [namaKost, setNamaKost] = useState("");
  const [alamat, setAlamat] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [fasilitas, setFasilitas] = useState("");
  const [noHp, setNoHp] = useState("");
  // state untuk menampilkan pesan error
  const [pesan, setPesan] = useState("");

  // nomor hp hanya boleh angka
  const handleInputNoHp = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // regex untuk hanya angka
    const regex = /^[0-9]*$/;
    if (regex.test(value)) {
      setNoHp(value);
    }
  }

  // fungsi simpan data kost ke API
  const handleSimpan = async () => {
    // cek field yang wajib diisi
    if (!namaKost || !alamat || !noHp) {
      setPesan("Nama kost, alamat, dan nomor HP wajib diisi");
      return;
    }

    const res = await fetch("/api/kost", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nama_kost: namaKost,
        alamat,
        deskripsi,
        fasilitas,
        noHp
      })
    });
    const hasil = await res.json();

    if (hasil.success) {
      // kalau berhasil, kembali ke tabel
      router.push("/kost/view");
    } else {
      setPesan(hasil.message);
    }
  }

  return (
    <div className="min-h-screen bg-kost-putih p-6">
      <div className="max-w-3xl mx-auto">

        <div className="text-2xl font-bold text-kost-navy mb-6">Tambah Kost</div>

        {/* area form tambah kost */}
        <div className="bg-white rounded-xl shadow p-6 grid sm:grid-cols-2 gap-4">

          <div className="grid grid-rows-2 gap-0">
            <div>Nama Kost</div>
            <input type="text" placeholder="Isi Nama Kost" maxLength={50}
              value={namaKost}
              onChange={(e) => setNamaKost(e.target.value)}
              className="input w-full focus:outline-none focus:border-kost-ungu focus:ring-2 focus:ring-kost-ungu transition-all duration-200" />
          </div>

          <div className="grid grid-rows-2 gap-0">
            <div>Alamat</div>
            <input type="text" placeholder="Isi Alamat" maxLength={100}
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="input w-full focus:outline-none focus:border-kost-ungu focus:ring-2 focus:ring-kost-ungu transition-all duration-200" />
          </div>

          <div className="grid grid-rows-2 gap-0">
            <div>Deskripsi</div>
            <input type="text" placeholder="Isi Deskripsi" maxLength={100}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              className="input w-full focus:outline-none focus:border-kost-ungu focus:ring-2 focus:ring-kost-ungu transition-all duration-200" />
          </div>

          <div className="grid grid-rows-2 gap-0">
            <div>Fasilitas</div>
            <input type="text" placeholder="Contoh: WiFi, AC, Kasur" maxLength={100}
              value={fasilitas}
              onChange={(e) => setFasilitas(e.target.value)}
              className="input w-full focus:outline-none focus:border-kost-ungu focus:ring-2 focus:ring-kost-ungu transition-all duration-200" />
          </div>

          <div className="grid grid-rows-2 gap-0">
            <div>No HP</div>
            <input type="text" placeholder="Isi Nomor HP" maxLength={13}
              value={noHp}
              onChange={handleInputNoHp}
              className="input w-full focus:outline-none focus:border-kost-ungu focus:ring-2 focus:ring-kost-ungu transition-all duration-200" />
          </div>

        </div>

        {/* pesan error kalau ada */}
        {pesan && <div className="text-red-600 mt-3">{pesan}</div>}

        {/* area tombol */}
        <div className="my-5 flex sm:flex-row flex-col sm:gap-5 gap-3">
          <button onClick={handleSimpan} className="btn bg-kost-ungu text-white border-none sm:w-40 w-full">Simpan</button>
          <Link href="/kost/view" className="btn btn-outline sm:w-40 w-full">Batal</Link>
        </div>

      </div>
    </div>
  )
}