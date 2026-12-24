"use client";

import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Membuat interface untuk tipe data kamar
interface Kamar {
  id: number;
  nomor_kamar: string;
  tipe_kamar: string;
  harga: number;
  stok: number;
  fasilitas: string;
  status: string;
}

export default function ViewKamar() {
  // Menyimpan data kamar dari API
  const [dataKamar, setDataKamar] = useState<Kamar[]>([]);

  // Menggunakan router untuk berpindah halaman
  const router = useRouter();

  // Mengambil data kamar dari API
  useEffect(() => {
    // Fungsi untuk menampilkan data kamar
    const getKamar = async () => {
      const response = await axios.get("http://localhost:3000/api/kamar");
      // Menyimpan data API ke dalam state
      setDataKamar(response.data.data);
    };

    // Memanggil fungsi getKamar
    getKamar();
  }, []);

  // Fungsi untuk membuka halaman Edit
  const handleEdit = (id: number) => {
    sessionStorage.setItem("idKamar", String(id));
    router.push("/kamar/edit");
  };

  // Fungsi untuk menghapus data kamar
  const handleDelete = async (id: number) => {
    if (confirm("Apakah kamu yakin ingin menghapus data kamar ini?")) {
      await axios.delete("http://localhost:3000/api/kamar", {
        data: { id: id },
      });

      // Memperbarui tampilan data kamar
      const response = await axios.get(
        "http://localhost:3000/api/kamar"
      );
      setDataKamar(response.data.data);
    }
  };

  // Fungsi untuk format rupiah
  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID").format(angka);
  };

  return (
    <div className="min-h-screen bg-[#F5F3E9] p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-[#24352F] mb-6">Data Kamar</h1>

        <div className="overflow-x-auto">
          <table className="table w-full">
          <thead>
            <tr className="bg-[#087F5B] text-white text-center">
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
            {/*index adalah nomor urutan posisi data dalam array. */}
            {dataKamar.map((kamar, index) => (
              <tr key={kamar.id} className="hover:bg-amber-100">
                <td className="text-center">{index + 1}</td>
                <td>{kamar.nomor_kamar}</td>
                <td>{kamar.tipe_kamar}</td>
                <td className="text-right">{formatRupiah(kamar.harga)}</td>
                <td className="text-center">{kamar.stok}</td>
                <td>{kamar.fasilitas}</td>
                <td className="text-center">{kamar.status}</td>
                <td>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(kamar.id)}className="btn btn-sm bg-[#087F5B] text-white hover:bg-[#066B4D]">Edit</button>
                    <button onClick={() => handleDelete(kamar.id)}className="btn btn-sm btn-error text-white">Hapus</button>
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
}
