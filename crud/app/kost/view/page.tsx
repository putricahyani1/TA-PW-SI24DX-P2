"use client"
import React from 'react'
import Link from 'next/link'

export default function ViewKostPage() {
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
              {/* isi data nanti diambil dari API */}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}