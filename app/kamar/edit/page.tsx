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

    // mengambil id kamar dari URL
  useEffect(() => {
    const parameter = new URLSearchParams(window.location.search);
    const idKamar = parameter.get("id");

    if (idKamar) {
      setId(idKamar);
    }
  }, []);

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
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-8"></div>

      {/* judul halaman */}
      <h1 className="text-2xl font-bold text-[#24352F] mb-6">
        Edit Data Kamar
      </h1>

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
          onChange={(e) => setHarga(e.target.value)}
        />
      </div>

      {/* input stok */}
      <div className="mb-4">
        <label className="block mb-2 text-[#24352F]">Stok</label>
        <input
          type="text"
          className="input input-bordered w-full"
          value={stok}
          onChange={(e) => setStok(e.target.value)}
        />
      </div>      


    </div>    
  );
}