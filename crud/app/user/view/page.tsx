"use client"
import React, { useEffect, useState } from 'react'


export default function ViewUserPage() {
     // state untuk menyimpan data user dari API
  const [dataUser, setDataUser] = useState<any[]>([]);
  // state untuk status loading
  const [loading, setLoading] = useState(true);

  // ambil data waktu halaman pertama dibuka
  useEffect(() => {
    const ambilData = async () => {
      try {
        const res = await fetch("/api/user");
        const hasil = await res.json();
        // jaga-jaga kalau bentuknya { data: [...] }
        setDataUser(Array.isArray(hasil) ? hasil : hasil.data ?? []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    ambilData();
  }, []);
  return (
    <div className="min-h-screen bg-kost-putih p-6">
      <div className="max-w-5xl mx-auto">

        {/* judul halaman */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-2xl font-bold text-kost-navy">Daftar Penghuni</div>
          <button className="btn bg-kost-ungu text-white border-none">Tambah Penghuni</button>
        </div>

        {/* area tabel */}
        <div className="overflow-x-auto rounded-xl shadow bg-white">
          <table className="table">
            <thead className="bg-kost-navy text-kost-putih">
              <tr>
                <th>No</th>
                <th>Nama</th>
                <th>Email</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {/* isi data nanti diambil dari API */}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}