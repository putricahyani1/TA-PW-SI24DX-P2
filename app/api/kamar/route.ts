
// Mengimpor Prisma untuk mengakses database
import { prisma } from "@/lib/prisma";
// Mengimpor NextResponse untuk mengirim respons API
import { NextRequest, NextResponse } from "next/server";

// GET: Menampilkan seluruh data kamar dari database
export const GET = async () => {
  try {
    // Mengambil seluruh data kamar dari tabel tb_kamar
    const kamar = await prisma.tb_kamar.findMany();

    // Mengirim respons jika data kamar berhasil diambil
    return NextResponse.json(
      {
        success: true,
        message:
          kamar.length === 0
            ? "Data kamar belum tersedia"
            : "Data kamar berhasil ditampilkan",
        data: kamar,
        // Menyimpan informasi tambahan tentang respons API
        meta: {
          total: kamar.length,
          code: 200,
          status: "success",
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    // Menampilkan error GET kamar pada terminal
    console.error("Error GET kamar:", error);

    // Mengirim respons jika gagal mengambil data kamar
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data kamar",
      },
      { status: 500 },
    );
  }
};

// POST: Menambahkan data kamar ke database
export const POST = async (request: NextRequest) => {
  try {
    // Mengambil data yang dikirim melalui request body
    const body = await request.json();

    // Mengambil nilai setiap field dari request body
    const {
      id_kost,
      nomor_kamar,
      tipe_kamar,
      harga,
      stok,
      fasilitas,
      status,
    } = body;

    // Memeriksa apakah data wajib sudah diisi
    const check =
      id_kost === undefined ||
      id_kost === null ||
      id_kost === "" ||
      !nomor_kamar ||
      harga === undefined ||
      stok === undefined ||
      !status;

    // Mengirim respons jika ada data wajib yang belum diisi
    if (check) {
      return NextResponse.json(
        {
          success: false,
          message:
            "ID kost, nomor kamar, harga, stok, dan status wajib diisi",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah ID kost berupa angka bulat positif
    if (!Number.isInteger(Number(id_kost)) || Number(id_kost) <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "ID kost harus berupa angka yang valid",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah harga dan stok berupa angka positif atau nol
    if (
      !Number.isInteger(Number(harga)) ||
      Number(harga) < 0 ||
      !Number.isInteger(Number(stok)) ||
      Number(stok) < 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Harga dan stok harus berupa angka positif atau nol",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah status kamar sesuai pilihan yang tersedia
    if (!["Tersedia", "Tidak Tersedia"].includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Status kamar tidak valid",
        },
        { status: 400 },
      );
    }

    // Mencari data kost berdasarkan ID kost
    const cariKost = await prisma.tb_kost.findUnique({
      where: {
        id_kost: Number(id_kost),
      },
    });

    // Memeriksa apakah data kost ditemukan
    if (!cariKost) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kost tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Mengambil seluruh ID kamar yang sudah tersimpan
    const dataKamar = await prisma.tb_kamar.findMany({
      select: {
        id_kamar: true,
      },
    });

    // Mencari nomor ID kamar terbesar yang sudah digunakan
    const nomorTerakhir = dataKamar.reduce((terbesar, kamar) => {
      const nomor = Number(kamar.id_kamar.substring(1));
      return nomor > terbesar ? nomor : terbesar;
    }, 0);

    // Membuat ID kamar baru dengan format K001, K002, dan seterusnya
    const id_kamar =
      "K" + String(nomorTerakhir + 1).padStart(3, "0");

    // Menambahkan data kamar baru ke tabel tb_kamar
    const kamar = await prisma.tb_kamar.create({
      data: {
        id_kamar,
        id_kost: Number(id_kost),
        nomor_kamar,
        tipe_kamar,
        harga: Number(harga),
        stok: Number(stok),
        fasilitas,
        status,
      },
    });

    // Mengirim respons jika data kamar berhasil ditambahkan
    return NextResponse.json(
      {
        success: true,
        message: "Data kamar berhasil ditambahkan",
        data: kamar,
      },
      { status: 201 },
    );
  } catch (error) {
    // Menampilkan error POST kamar pada terminal
    console.error("Error POST kamar:", error);

    // Mengirim respons jika gagal menambahkan data kamar
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menambahkan data kamar",
      },
      { status: 500 },
    );
  }
};

// PUT: Mengubah data kamar berdasarkan ID kamar
export const PUT = async (request: NextRequest) => {
  try {
    // Mengambil data yang dikirim melalui request body
    const body = await request.json();

    // Mengambil ID dan data kamar dari request body
    const {
      id_kamar,
      id_kost,
      nomor_kamar,
      tipe_kamar,
      harga,
      stok,
      fasilitas,
      status,
    } = body;

    // Memeriksa apakah seluruh data wajib sudah diisi
    const check =
      !id_kamar ||
      id_kost === undefined ||
      id_kost === null ||
      id_kost === "" ||
      !nomor_kamar ||
      harga === undefined ||
      stok === undefined ||
      !status;

    // Mengirim respons jika ada data wajib yang belum diisi
    if (check) {
      return NextResponse.json(
        {
          success: false,
          message:
            "ID kamar, ID kost, nomor kamar, harga, stok, dan status wajib diisi",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah ID kost berupa angka bulat positif
    if (!Number.isInteger(Number(id_kost)) || Number(id_kost) <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "ID kost harus berupa angka yang valid",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah harga dan stok berupa angka positif atau nol
    if (
      !Number.isInteger(Number(harga)) ||
      Number(harga) < 0 ||
      !Number.isInteger(Number(stok)) ||
      Number(stok) < 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Harga dan stok harus berupa angka positif atau nol",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah status kamar sesuai pilihan yang tersedia
    if (!["Tersedia", "Tidak Tersedia"].includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Status kamar tidak valid",
        },
        { status: 400 },
      );
    }

    // Mencari data kost berdasarkan ID kost
    const cariKost = await prisma.tb_kost.findUnique({
      where: {
        id_kost: Number(id_kost),
      },
    });

    // Memeriksa apakah data kost ditemukan
    if (!cariKost) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kost tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Mencari data kamar berdasarkan ID kamar
    const cariKamar = await prisma.tb_kamar.findUnique({
      where: {
        id_kamar,
      },
    });

    // Memeriksa apakah data kamar ditemukan
    if (!cariKamar) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kamar tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Mengubah data kamar berdasarkan ID kamar
    const kamar = await prisma.tb_kamar.update({
      where: {
        id_kamar,
      },
      data: {
        id_kost: Number(id_kost),
        nomor_kamar,
        tipe_kamar,
        harga: Number(harga),
        stok: Number(stok),
        fasilitas,
        status,
      },
    });

    // Mengirim respons jika data kamar berhasil diubah
    return NextResponse.json(
      {
        success: true,
        message: "Data kamar berhasil diubah",
        data: kamar,
      },
      { status: 200 },
    );
  } catch (error) {
    // Menampilkan error PUT kamar pada terminal
    console.error("Error PUT kamar:", error);

    // Mengirim respons jika gagal mengubah data kamar
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengubah data kamar",
      },
      { status: 500 },
    );
  }
};

// DELETE: Menghapus data kamar dari database
export const DELETE = async (request: NextRequest) => {
  try {
    // Mengambil data yang dikirim melalui request body
    const body = await request.json();

    // Mengambil ID kamar dari request body
    const { id_kamar } = body;

    // Memeriksa apakah ID kamar sudah diisi
    if (!id_kamar) {
      return NextResponse.json(
        {
          success: false,
          message: "ID kamar wajib diisi",
        },
        { status: 400 },
      );
    }

    // Mencari data kamar berdasarkan ID kamar
    const cariKamar = await prisma.tb_kamar.findUnique({
      where: {
        id_kamar,
      },
    });

    // Memeriksa apakah data kamar ditemukan
    if (!cariKamar) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kamar tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Mencari data booking yang menggunakan kamar tersebut
    const cariBooking = await prisma.tb_booking.findFirst({
      where: {
        id_kamar: id_kamar,
      },
    });

    // Memeriksa apakah kamar masih digunakan dalam data booking
    if (cariBooking) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kamar tidak dapat dihapus karena masih memiliki data booking",
        },
        { status: 409 },
      );
    }

    // Menghapus data kamar berdasarkan ID kamar
    const kamar = await prisma.tb_kamar.delete({
      where: {
        id_kamar,
      },
    });

    // Mengirim respons jika data kamar berhasil dihapus
    return NextResponse.json(
      {
        success: true,
        message: "Data kamar berhasil dihapus",
        data: kamar,
      },
      { status: 200 },
    );
  } catch (error) {
    // Menampilkan error DELETE kamar pada terminal
    console.error("Error DELETE kamar:", error);

    // Mengirim respons jika gagal menghapus data kamar
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menghapus data kamar",
      },
      { status: 500 },
    );
  }
};