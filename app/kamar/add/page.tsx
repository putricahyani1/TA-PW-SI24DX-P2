"use client";

import React from "react";

export default function AddPage() {
  return (
  <div className="container mx-auto p-5">

    {/* Judul halaman */}
    <h1 className="text-2xl font-bold mb-5">Tambah Data Kamar</h1>

        {/* Form tambah data kamar */}
    <div className="grid grid-cols-2 gap-4">

      {/* Input nomor kamar */}
      <div>
        <label>Nomor Kamar</label>
        <input type="text" placeholder="Masukkan nomor kamar" className="input input-bordered w-full" />
      </div>

    {/* Input tipe kamar */}
      <div>
        <label>Tipe Kamar</label>
        <input type="text" placeholder="Masukkan tipe kamar" className="input input-bordered w-full" />
      </div>

    {/* Input harga */}
      <div>
        <label>Harga</label>
        <input type="text" placeholder="Masukkan harga kamar" className="input input-bordered w-full" />
      </div>

    {/* Input stok */}
      <div>
        <label>Stok</label>
        <input type="text" placeholder="Masukkan jumlah kamar" className="input input-bordered w-full" />
      </div>

    {/* Input fasilitas */}
      <div>
        <label>Fasilitas</label>
        <input type="text" placeholder="Masukkan fasilitas kamar" className="input input-bordered w-full" />
      </div>

    {/* Pilihan status */}
      <div>
        <label>Status</label>
        <select className="select select-bordered w-full">
          <option value="Tersedia">Tersedia</option>
          <option value="Penuh">Penuh</option>
        </select>
      </div>
    </div>

    {/* Tombol aksi */}
    <div className="mt-5 flex gap-2">
      <button className="btn btn-primary">Simpan</button>
      <button className="btn btn-error">Batal</button>
    </div>

  </div>
);
}