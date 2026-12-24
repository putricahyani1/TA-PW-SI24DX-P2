
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// bentuk data kamar sesuai tabel tb_kamar
type Kamar = {
  id: number;
  nomor_kamar: string;
  tipe_kamar: string;
  harga: number;
  stok: number;
  fasilitas: string | null;
  status: string;
};

export default function EditKamarPage() {
  const router = useRouter();

  // menyimpan ID kamar yang dipilih
  const idKamar = useRef<string | null>(null);

  // state untuk setiap input
  const [nomorKamar, setNomorKamar] = useState("");
  const [tipeKamar, setTipeKamar] = useState("");
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");
  const [fasilitas, setFasilitas] = useState("");
  const [status, setStatus] = useState("Tersedia");

  // state untuk menampilkan pesan
  const [pesan, setPesan] = useState("");

  // mengambil ID dan data kamar yang akan diedit
  useEffect(() => {
    const id = sessionStorage.getItem("idKamar");
    idKamar.current = id;

    if (!id) return;

    const ambilData = async () => {
      try {
        const res = await fetch("/api/kamar");
        const hasil = await res.json();

        const kamar = (hasil.data ?? []).find(
          (unit: Kamar) => String(unit.id) === id
        );

        if (kamar) {
          setNomorKamar(kamar.nomor_kamar);
          setTipeKamar(kamar.tipe_kamar);
          setHarga(String(kamar.harga));
          setStok(String(kamar.stok));
          setFasilitas(kamar.fasilitas ?? "");
          setStatus(kamar.status);
        } else {
          setPesan("Data kamar tidak ditemukan");
        }
      } catch {
        setPesan("Gagal mengambil data kamar");
      }
    };

    ambilData();
  }, []);

  // harga dan stok hanya boleh diisi angka
  const handleInputAngka = (
    e: React.ChangeEvent<HTMLInputElement>,
    setValue: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const value = e.target.value;
    const regex = /^[0-9]*$/;

    if (regex.test(value)) {
      setValue(value);
    }
  };

  // menyimpan perubahan data kamar ke API
  const handleSimpan = async () => {
    const id = idKamar.current;

    // memeriksa input wajib
    if (!id || !nomorKamar || !harga || !stok || !status) {
      setPesan("Nomor kamar, harga, stok, dan status wajib diisi");
      return;
    }

    try {
      const res = await fetch("/api/kamar", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: Number(id),
          nomor_kamar: nomorKamar,
          tipe_kamar: tipeKamar,
          harga: Number(harga),
          stok: Number(stok),
          fasilitas,
          status,
        }),
      });

      const hasil = await res.json();

      if (hasil.success) {
        sessionStorage.removeItem("idKamar");
        router.push("/kamar/view");
      } else {
        setPesan(hasil.message || "Gagal mengubah data kamar");
      }
    } catch {
      setPesan("Terjadi kesalahan saat mengubah data kamar");
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F3E9] p-6">
      <div className="max-w-3xl mx-auto">

        {/* judul halaman */}
        <div className="text-2xl font-bold text-[#24352F] mb-6">
          Edit Kamar
        </div>

        {/* area form edit kamar */}
        <div className="bg-white rounded-xl shadow p-6 grid sm:grid-cols-2 gap-4">

          {/* input nomor kamar */}
          <div className="grid grid-rows-2 gap-0">
            <div className="text-[#24352F] font-medium">Nomor Kamar</div>
            <input
              type="text"
              maxLength={20}
              value={nomorKamar}
              onChange={(e) => setNomorKamar(e.target.value)}
              className="input w-full focus:outline-none focus:border-[#087F5B] focus:ring-2 focus:ring-[#087F5B]"
            />
          </div>

          {/* input tipe kamar */}
          <div className="grid grid-rows-2 gap-0">
            <div className="text-[#24352F] font-medium">Tipe Kamar</div>
            <input
              type="text"
              maxLength={50}
              value={tipeKamar}
              onChange={(e) => setTipeKamar(e.target.value)}
              className="input w-full focus:outline-none focus:border-[#087F5B] focus:ring-2 focus:ring-[#087F5B]"
            />
          </div>

          {/* input harga */}
          <div className="grid grid-rows-2 gap-0">
            <div className="text-[#24352F] font-medium">Harga</div>
            <input
              type="text"
              value={harga}
              onChange={(e) => handleInputAngka(e, setHarga)}
              className="input w-full focus:outline-none focus:border-[#087F5B] focus:ring-2 focus:ring-[#087F5B]"
            />
          </div>

          {/* input stok */}
          <div className="grid grid-rows-2 gap-0">
            <div className="text-[#24352F] font-medium">Stok</div>
            <input
              type="text"
              value={stok}
              onChange={(e) => handleInputAngka(e, setStok)}
              className="input w-full focus:outline-none focus:border-[#087F5B] focus:ring-2 focus:ring-[#087F5B]"
            />
          </div>

          {/* input fasilitas */}
          <div className="grid grid-rows-2 gap-0">
            <div className="text-[#24352F] font-medium">Fasilitas</div>
            <input
              type="text"
              maxLength={100}
              value={fasilitas}
              onChange={(e) => setFasilitas(e.target.value)}
              className="input w-full focus:outline-none focus:border-[#087F5B] focus:ring-2 focus:ring-[#087F5B]"
            />
          </div>

          {/* pilihan status kamar */}
          <div className="grid grid-rows-2 gap-0">
            <div className="text-[#24352F] font-medium">Status</div>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="select w-full focus:outline-none focus:border-[#087F5B] focus:ring-2 focus:ring-[#087F5B]"
            >
              <option value="Tersedia">Tersedia</option>
              <option value="Tidak Tersedia">Tidak Tersedia</option>
            </select>
          </div>

        </div>

        {/* menampilkan pesan jika terjadi kesalahan */}
        {pesan && (
          <div className="text-red-600 mt-3">
            {pesan}
          </div>
        )}

        {/* tombol simpan dan batal */}
        <div className="my-5 flex sm:flex-row flex-col sm:gap-5 gap-3">
          <button
            onClick={handleSimpan}
            className="btn bg-[#087F5B] text-white border-none hover:bg-[#066B4D] sm:w-40 w-full"
          >
            Simpan Perubahan
          </button>

          <Link
            href="/kamar/view"
            className="btn btn-outline border-[#087F5B] text-[#087F5B] hover:bg-[#087F5B] hover:text-white sm:w-40 w-full"
          >
            Batal
          </Link>
        </div>

      </div>
    </div>
  );
}
