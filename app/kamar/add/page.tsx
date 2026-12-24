"use client";
import axios from "axios";
import React from "react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AddPage() {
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
        // 1000 = 1 detik
        setShowToast(false);
      }, 3000);

      // bersihkan timer
      return () => clearTimeout(timer);
    }, [showToast]);

    // buat fungsi untuk isi harga hanya angka
    const handleInputHarga = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      // regex untuk hanya angka
      const regex = /^[0-9]*$/;
      if (regex.test(value)) {
        setHarga(value);
      }
    };

    // buat fungsi untuk isi stok hanya angka
    const handleInputStok = (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      // regex untuk hanya angka
      const regex = /^[0-9]*$/;
      if (regex.test(value)) {
        setStok(value);
      }
    };

    // buat fungsi untuk simpan data kamar
    const handleSave = () => {
    // alert(kode);
    axios
      .post("http://localhost:3000/api/kamar", {
        nomor_kamar: nomor_kamar,
        tipe_kamar: tipe_kamar,
        harga: Number(harga),
        stok: Number(stok),
        fasilitas: fasilitas,
        status: status,
      })
      .then((response) => {
        // ambil key "message"
        setResponse(response.data.message);

        // ambil key "success"
        setSuccess(response.data.success);
      })
      .catch((error) => {
        // ambil key "message"
        setResponse(error.response.data.message);

        // ambil key "success"
        setSuccess(error.response.data.success);
      })
      .finally(() => {
        // tampilkan toast
        setShowToast(true);
      });
    };

    return (
    <>
      <div className="min-h-screen bg-[#F5F3E9] p-6">
      <div className="max-w-4xl mx-auto">
      {/* judul halaman */}
        <div className="text-xl font-bold text-[#24352F] mb-5">Tambah Data Kamar</div>

        {/* area form tambah data */}
        <div className="bg-white rounded-xl shadow p-6 grid sm:grid-cols-2 grid-cols-1 gap-4">
          {/* input nomor kamar */}
          <div className="grid grid-rows-2 gap-0">
            <div>Nomor Kamar</div>

            <div>
              <input
                type="text"
                placeholder="Isi Nomor Kamar"
                maxLength={10}
                value={nomor_kamar}
                onChange={(e) => setNomorKamar(e.target.value)}
                className="input w-full bg-white border-gray-200 focus:outline-none focus:border-[#087F5B] focus:ring-1 focus:ring-[#20A879] transition-all duration-200"
              />
            </div>
          </div>

          {/* input tipe kamar */}
          <div className="grid grid-rows-2 gap-0">
            <div>Tipe Kamar</div>

            <div>
              <input
                type="text"
                placeholder="Isi Tipe Kamar"
                maxLength={50}
                value={tipe_kamar}
                onChange={(e) => setTipeKamar(e.target.value)}
                className="input w-full bg-white border-gray-200 focus:outline-none focus:border-[#087F5B] focus:ring-1 focus:ring-[#20A879] transition-all duration-200"
              />
            </div>
          </div>

          {/* input harga kamar */}
          <div className="grid grid-rows-2 gap-0">
            <div>Harga Kamar</div>

            <div>
              <input
                type="text"
                placeholder="Isi Harga Kamar"
                maxLength={10}
                value={harga}
                onChange={handleInputHarga}
                className="input w-full bg-white border-gray-200 focus:outline-none focus:border-[#087F5B] focus:ring-1 focus:ring-[#20A879] transition-all duration-200"
              />
            </div>
          </div>

          {/* input stok kamar */}
          <div className="grid grid-rows-2 gap-0">
            <div>Stok Kamar</div>

            <div>
              <input
                type="text"
                placeholder="Isi Stok Kamar"
                maxLength={10}
                value={stok}
                onChange={handleInputStok}
                className="input w-full bg-white border-gray-200 focus:outline-none focus:border-[#087F5B] focus:ring-1 focus:ring-[#20A879] transition-all duration-200"
              />
            </div>
          </div>

          {/* input fasilitas kamar */}
          <div className="grid grid-rows-2 gap-0">
            <div>Fasilitas Kamar</div>

              <div>
                <input
                  type="text"
                  placeholder="Isi Fasilitas Kamar"
                  maxLength={255}
                  value={fasilitas}
                  onChange={(e) => setFasilitas(e.target.value)}
                  className="input w-full bg-white border-gray-200 focus:outline-none focus:border-[#087F5B] focus:ring-1 focus:ring-[#20A879] transition-all duration-200"
                />
              </div>
            </div>

          {/* pilihan status kamar */}
          <div className="grid grid-rows-2 gap-0">
            <div>Status Kamar</div>

            <div>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="select w-full bg-white border-gray-200 focus:outline-none focus:border-[#087F5B] focus:ring-1 focus:ring-[#20A879]">
                <option value="Tersedia">Tersedia</option>
                <option value="Penuh">Penuh</option>
              </select>
            </div>
          </div>
        </div>

        {/* area tombol */}
        <div className="my-5 flex sm:flex-row flex-col sm:gap-5 gap-3">
        {/* tombol simpan */}
          <button className="btn bg-[#087F5B] hover:bg-[#066B4D] text-white border-none sm:w-40 w-full" onClick={handleSave}>Simpan</button>
        {/* tombol batal */}
          <Link href="/kamar/view"className="btn btn-outline sm:w-40 w-full border-[#087F5B] text-[#087F5B] hover:bg-[#087F5B] hover:text-white">Batal</Link>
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
    </>
  );
}
