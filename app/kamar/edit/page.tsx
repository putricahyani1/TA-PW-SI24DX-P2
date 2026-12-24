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

  return (
    <div>
      <h1>Edit Data Kamar</h1>
    </div>
  );
}