"use client"
import React, { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

// bentuk data kost sesuai tabel tb_kost
type Kost = {
  id_kost: number;
  nama_kost: string;
  alamat: string;
  deskripsi: string | null;
  fasilitas: string | null;
  noHp: string;
};

function FormEditKost() {

  const router = useRouter();
  // id kost diambil dari alamat, contoh /kost/edit?id=3
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  // state untuk tiap input
  const [namaKost, setNamaKost] = useState("");
  const [alamat, setAlamat] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [fasilitas, setFasilitas] = useState("");
  const [noHp, setNoHp] = useState("");
  // state untuk pesan error
  const [pesan, setPesan] = useState("");

  // ambil data kost lama lalu isi ke form
  useEffect(() => {
    const ambilData = async () => {
      const res = await fetch("/api/kost");
      const hasil = await res.json();
      const kost = (hasil.data ?? []).find((k: Kost) => k.id_kost === Number(id));
      if (kost) {
        setNamaKost(kost.nama_kost);
        setAlamat(kost.alamat);
        setDeskripsi(kost.deskripsi ?? "");
        setFasilitas(kost.fasilitas ?? "");
        setNoHp(kost.noHp);
      } else {
        setPesan("Data kost tidak ditemukan");
      }
    }
    ambilData();
  }, [id]);

  // nomor hp hanya boleh angka
  const handleInputNoHp = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // regex untuk hanya angka
    const regex = /^[0-9]*$/;
    if (regex.test(value)) {
      setNoHp(value);
    }
  }

  // fungsi simpan perubahan ke API (PUT, id dikirim lewat body)
  const handleSimpan = async () => {
    if (!namaKost || !alamat || !noHp) {
      setPesan("Nama kost, alamat, dan nomor HP wajib diisi");
      return;
    }

    const res = await fetch("/api/kost", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: Number(id),
        nama_kost: namaKost,
        alamat,
        deskripsi,
        fasilitas,
        noHp
      })
    });
    const hasil = await res.json();

    if (hasil.success) {
      router.push("/kost/view");
    } else {
      setPesan(hasil.message);
    }
  }

  return (
    <div className="min-h-screen bg-kost-putih p-6">
      <div className="max-w-3xl mx-auto">

        <div className="text-2xl font-bold text-kost-navy mb-6">Edit Kost</div>

        {/* area form edit kost */}
        <div className="bg-white rounded-xl shadow p-6 grid sm:grid-cols-2 gap-4">

          <div className="grid grid-rows-2 gap-0">
            <div>Nama Kost</div>
            <input type="text" maxLength={50}
              value={namaKost}
              onChange={(e) => setNamaKost(e.target.value)}
              className="input w-full focus:outline-none focus:border-kost-ungu focus:ring-2 focus:ring-kost-ungu transition-all duration-200" />
          </div>

          <div className="grid grid-rows-2 gap-0">
            <div>Alamat</div>
            <input type="text" maxLength={100}
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              className="input w-full focus:outline-none focus:border-kost-ungu focus:ring-2 focus:ring-kost-ungu transition-all duration-200" />
          </div>

          <div className="grid grid-rows-2 gap-0">
            <div>Deskripsi</div>
            <input type="text" maxLength={100}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              className="input w-full focus:outline-none focus:border-kost-ungu focus:ring-2 focus:ring-kost-ungu transition-all duration-200" />
          </div>

          <div className="grid grid-rows-2 gap-0">
            <div>Fasilitas</div>
            <input type="text" maxLength={100}
              value={fasilitas}
              onChange={(e) => setFasilitas(e.target.value)}
              className="input w-full focus:outline-none focus:border-kost-ungu focus:ring-2 focus:ring-kost-ungu transition-all duration-200" />
          </div>

          <div className="grid grid-rows-2 gap-0">
            <div>No HP</div>
            <input type="text" maxLength={13}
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

// useSearchParams harus dibungkus Suspense
export default function EditKostPage() {
  return (
    <Suspense fallback={<div className="p-6">Memuat...</div>}>
      <FormEditKost />
    </Suspense>
  )
}