"use client";

// Mengimpor React dan useState untuk mengelola data kamar
import React, { useState } from "react";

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

  return (
    <div>
      <h1>Halaman View Data Kamar</h1>
    </div>
  );
};

// Mengekspor halaman View Kamar
export default ViewKamar;