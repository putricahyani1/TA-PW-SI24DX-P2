"use client";

// Mengimpor React dan useState untuk mengelola data kamar
import React, { useState, useEffect } from "react";
import axios from "axios";

// Membuat tipe data kamar
type Kamar = {
  id: number;
  nomor_kamar: string;
  tipe_kamar: string;
  harga: number;
  stok: number;
  fasilitas: string;
  status: string;
};

// Halaman untuk menampilkan data kamar
const ViewKamar = () => {
  // Menyimpan data kamar dari database
  const [dataKamar, setDataKamar] = useState<Kamar[]>([]);

  // Mengambil seluruh data kamar dari API
  const getKamar = async () => {
    await axios
      .get("http://localhost:3000/api/kamar")
      .then((response) => {
        setDataKamar(response.data.data);
      });
  };

  // Menjalankan fungsi getKamar saat halaman pertama kali dibuka
  useEffect(() => {
    getKamar();
  }, []);

return (
  <div className="min-h-screen bg-[#F5F3E9] p-6">
    <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-8">
      <h1 className="text-2xl font-bold text-[#24352F] mb-6">Data Kamar</h1>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr className="bg-[#087F5B] text-white">
              <th>No</th>
              <th>Nomor Kamar</th>
              <th>Tipe Kamar</th>
              <th>Harga</th>
              <th>Stok</th>
              <th>Fasilitas</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {dataKamar.map((kamar, index) => (
              <tr key={kamar.id}>
                <td>{index + 1}</td>
                <td>{kamar.nomor_kamar}</td>
                <td>{kamar.tipe_kamar}</td>
                <td>{kamar.harga}</td>
                <td>{kamar.stok}</td>
                <td>{kamar.fasilitas}</td>
                <td>{kamar.status}</td>
                <td>
                <div className="flex gap-2">
                  <button className="btn btn-sm bg-[#087F5B] text-white hover:bg-[#066B4D]">Edit</button>
                  <button className="btn btn-sm btn-error text-white">Hapus</button>
                </div>
              </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

};

// Mengekspor halaman View Kamar
export default ViewKamar;