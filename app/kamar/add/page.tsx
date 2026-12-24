"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import React from "react";
import Link from "next/link";

// buat state untuk input data kamar
const [nomor_kamar, setNomorKamar] = useState("");
const [tipe_kamar, setTipeKamar] = useState("");
const [harga, setHarga] = useState("");
const [stok, setStok] = useState("");
const [fasilitas, setFasilitas] = useState("");
const [status, setStatus] = useState("Tersedia");
// buat state untuk toast (notifikasi)
const [showToast, setShowToast] = useState(false);
// buat state untuk hasil response API
const [response, setResponse] = useState("");
const [success, setSuccess] = useState(false);

// atur waktu delay toast dengan useEffect
useEffect(() => {
  // jika showToast = false
  if (!showToast) return;

  // jika showToast = true
  const timer = setTimeout(() => {
    // hilangkan toast setelah 3 detik
    setShowToast(false);
  }, 3000);

  // bersihkan timer
  return () => clearTimeout(timer);
}, [showToast]);

export default function AddKamarPage() {
  return (
    <div className="min-h-screen bg-[#F5F3E9] p-6">
      <div className="container mx-auto p-5">
    
        {/* Judul halaman */}
        <h1 className="text-2xl font-bold text-[#24352F] mb-6">Tambah Data Kamar</h1>

            {/* Form tambah data kamar */}
        <div className="bg-white rounded-xl shadow p-6">

        {/* Input nomor kamar */}
        <div className="mb-4">
            <label className="block mb-2">Nomor Kamar</label>
            <input type="text" placeholder="Masukkan nomor kamar" 
            className="input w-full bg-white border-gray-200" />
        </div>

        {/* Input tipe kamar */}
        <div className="mb-4">
            <label className="block mb-2">Tipe Kamar</label>
            <input type="text" placeholder="Masukkan tipe kamar" 
            className="input w-full bg-white border-gray-200" />
        </div>

        {/* Input harga */}
        <div className="mb-4">
            <label className="block mb-2">Harga</label>
            <input type="text" placeholder="Masukkan harga kamar" 
            className="input w-full bg-white border-gray-200" />
        </div>

        {/* Input stok */}
        <div className="mb-4">
            <label className="block mb-2">Stok</label>
            <input type="text" placeholder="Masukkan jumlah kamar" 
            className="input w-full bg-white border-gray-200" />
        </div>

        {/* Input fasilitas */}
        <div className="mb-4">
            <label className="block mb-2">Fasilitas</label>
            <input type="text" placeholder="Masukkan fasilitas kamar" 
            className="input w-full bg-white border-gray-200" />
        </div>

        {/* Pilihan status */}
        <div className="mb-4">
            <label className="block mb-2">Status</label>
            <select className="select select-bordered w-full">
            <option value="Tersedia">Tersedia</option>
            <option value="Penuh">Penuh</option>
            </select>
        </div>

        {/* Tombol aksi */}
        <div className="flex gap-2 mt-6">
        <button className="btn bg-[#087F5B] hover:bg-[#066B4D] text-white border-none">Simpan</button>
        <button className="btn btn-error">Batal</button>
        </div>
    </div>

    


    </div>
  </div>
);
}