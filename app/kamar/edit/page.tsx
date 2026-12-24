"use client";

import axios from "axios";
import React from "react";
import Link from "next/link";
import { useEffect, useState } from "react";

// halaman untuk mengubah data kamar
export default function EditPage() {
    // state untuk menyimpan id data kamar
  const [id, setId] = useState("");

  // state untuk menyimpan data kamar
  const [nomor_kamar, setNomorKamar] = useState("");
  const [tipe_kamar, setTipeKamar] = useState("");
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");
  const [fasilitas, setFasilitas] = useState("");
  const [status, setStatus] = useState("Tersedia");

  // state untuk menampilkan notifikasi
  const [showToast, setShowToast] = useState(false);
  const [response, setResponse] = useState("");
  const [success, setSuccess] = useState(false);

  // fungsi untuk membatasi input harga hanya angka
  const handleInputHarga = (value: string) => {
    if (/^[0-9]*$/.test(value)) {
      setHarga(value);
    }
  };

  // fungsi untuk membatasi input stok hanya angka
  const handleInputStok = (value: string) => {
    if (/^[0-9]*$/.test(value)) {
      setStok(value);
    }
  };

  // mengambil id kamar dari URL
  useEffect(() => {
    const parameter = new URLSearchParams(window.location.search);
    const idKamar = parameter.get("id");

    if (idKamar) {
      setId(idKamar);
    }
  }, []);

    // mengatur waktu tampil notifikasi
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [showToast]);

  // fungsi untuk mengambil data kamar berdasarkan id
  const getKamar = async () => {
    await axios
      .get("http://localhost:3000/api/kamar?id=" + id)
      .then((response) => {
        setNomorKamar(response.data.data.nomor_kamar);
        setTipeKamar(response.data.data.tipe_kamar);
        setHarga(String(response.data.data.harga));
        setStok(String(response.data.data.stok));
        setFasilitas(response.data.data.fasilitas);
        setStatus(response.data.data.status);
      });
  };

  // mengambil data kamar ketika id sudah tersedia
  useEffect(() => {
    if (id) {
      getKamar();
    }
  }, [id]);

    // fungsi untuk mengubah data kamar
  const handleSave = async () => {
    await axios
      .put("http://localhost:3000/api/kamar", {
        id: Number(id),
        nomor_kamar: nomor_kamar,
        tipe_kamar: tipe_kamar,
        harga: Number(harga),
        stok: Number(stok),
        fasilitas: fasilitas,
        status: status,
      })
      .then((response) => {
        setResponse(response.data.message);
        setSuccess(response.data.success);
      })
      .catch((error) => {
        setResponse(error.response.data.message);
        setSuccess(error.response.data.success);
      })
      .finally(() => {
        setShowToast(true);
      });
  };

  return (
    <div className="min-h-screen bg-[#F5F3E9] p-6">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8">

      {/* judul halaman */}
      <h1 className="text-2xl font-bold text-[#24352F] mb-6">Edit Data Kamar</h1>

      {/* input nomor kamar */}
      <div className="mb-4">
        <label className="block mb-2 text-[#24352F]">Nomor Kamar</label>
        <input
          type="text"
          className="input input-bordered w-full"
          value={nomor_kamar}
          onChange={(e) => setNomorKamar(e.target.value)}
        />
      </div>
      
      {/* input tipe kamar */}
      <div className="mb-4">
        <label className="block mb-2 text-[#24352F]">Tipe Kamar</label>
        <input
          type="text"
          className="input input-bordered w-full"
          value={tipe_kamar}
          onChange={(e) => setTipeKamar(e.target.value)}
        />
      </div>

      {/* input harga */}
      <div className="mb-4">
        <label className="block mb-2 text-[#24352F]">Harga</label>
        <input
          type="text"
          className="input input-bordered w-full"
          value={harga}
          onChange={(e) => handleInputHarga(e.target.value)}
        />
      </div>

      {/* input stok */}
      <div className="mb-4">
        <label className="block mb-2 text-[#24352F]">Stok</label>
        <input
          type="text"
          className="input input-bordered w-full"
          value={stok}
          onChange={(e) => handleInputStok(e.target.value)}
        />
      </div>
      
      {/* input fasilitas */}
      <div className="mb-4">
        <label className="block mb-2 text-[#24352F]">Fasilitas</label>
          <input
          type="text"
          className="input input-bordered w-full"
          value={fasilitas}
          onChange={(e) => setFasilitas(e.target.value)}
        />
      </div>
      
      {/* input status */}
      <div className="mb-6">
        <label className="block mb-2 text-[#24352F]">Status</label>
        <select 
          className="select select-bordered w-full"
          value={status}
          onChange={(e) => setStatus(e.target.value)}>
            <option value="Tersedia">Tersedia</option>
            <option value="Tidak Tersedia">Tidak Tersedia</option>
        </select>
      </div>

      {/* tombol simpan dan batal */}
      <div className="flex gap-3">
        <button onClick={handleSave}className="btn bg-[#087F5B] hover:bg-[#066B4D] text-white border-none flex-1">Simpan Perubahan</button>         

      <Link href="/kamar/view" className="btn btn-outline flex-1">Batal</Link>
     </div>

      {/* area toast */}
      {
        showToast ? (
          <div className="toast toast-top toast-end">
            <div
              className={`alert ${
                success
                  ? "bg-[#087F5B] text-white border-none"
                  : "alert-error"
              }`}
            >
              <span>{response}</span>
            </div>
          </div>
        ) : (
          ""
        )
      }
     </div>
    </div>    
  );
}