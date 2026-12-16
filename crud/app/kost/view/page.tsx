"use client"
import React, { useEffect, useState } from 'react'
import Link from 'next/link'

// bentuk data kost sesuai tabel tb_kost
type Kost = {
  id: number;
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

  return (
    <div className="min-h-screen bg-kost-putih p-6">
      <div className="max-w-6xl mx-auto">

        {/* judul halaman */}
        <div className="flex justify-between items-center mb-6">
          <div className="text-2xl font-bold text-kost-navy">Daftar Kost</div>
          <Link href="/kost/add" className="btn bg-kost-ungu text-white border-none">Tambah Kost</Link>
        </div>

        {/* area tabel */}
        <div className="overflow-x-auto rounded-xl shadow bg-white">
          <table className="table">
            <thead className="bg-kost-navy text-kost-putih">
              <tr>
                <th>No</th>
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
              {!loading && dataKost.length === 0 && (
                <tr><td colSpan={6} className="text-center">Belum ada data kost</td></tr>
              )}
              {dataKost.map((item, index) => (
                <tr key={item.id} className="hover:bg-sky-50 transition-all duration-200">
                  <td>{index + 1}</td>
                  <td>{item.nama_kost}</td>
                  <td>{item.alamat}</td>
                  <td>{item.fasilitas}</td>
                  <td>{item.noHp}</td>
                  <td></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}