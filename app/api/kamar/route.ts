
// Mengimpor Prisma untuk mengakses database
import { prisma } from "@/lib/prisma";
// Mengimpor NextRequest dan NextResponse untuk mengelola request dan response API
import { NextRequest, NextResponse } from "next/server";

// GET: Menampilkan seluruh data kamar dari database
export const GET = async () => {
  try {
    // Mengambil seluruh data kamar dari tabel tb_kamar
    const kamar = await prisma.tb_kamar.findMany();

    // Mengirim respons jika data kamar belum tersedia
    if (kamar.length === 0) {
      return NextResponse.json(
        {
          success: true,
          message: "Data kamar belum tersedia",
          data: [],
          meta: {
            total: 0,
            code: 200,
            status: "success",
            timestamp: new Date().toISOString(),
          },
        },
        { status: 200 },
      );
    }

    // Mengirim respons jika data kamar berhasil ditampilkan
    return NextResponse.json(
      {
        success: true,
        message: "Data kamar berhasil ditampilkan",
        data: kamar,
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
    // Mengirim respons jika terjadi kesalahan pada server
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menampilkan data kamar",
        error: error instanceof Error ? error.message : "Terjadi kesalahan",
      },
      { status: 500 },
    );
  }
};

// POST: Menambahkan data kamar baru ke database
export const POST = async (request: NextRequest) => {
  try {
    // Mengambil data dari request body
    const body = await request.json();

    // Mengambil nilai setiap field dari request body
    const {
      id_kost,
      nomor_kamar,
      tipe_kamar,
      harga,
      satuan_harga,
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
      satuan_harga === undefined ||
      satuan_harga === null ||
      satuan_harga === "" ||
      stok === undefined ||
      !status;

    // Mengirim respons jika ada data wajib yang belum diisi
    if (check) {
      return NextResponse.json(
        {
          success: false,
          message:
            "ID kost, nomor kamar, harga, satuan harga, stok, dan status wajib diisi",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah satuan harga sesuai pilihan yang tersedia
    if (!["Bulanan", "Tahunan"].includes(satuan_harga)) {
      return NextResponse.json(
        {
          success: false,
          message: "Satuan harga harus Bulanan atau Tahunan",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah ID kost berupa angka positif
    if (!Number.isInteger(Number(id_kost)) || Number(id_kost) <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "ID kost harus berupa angka positif",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah harga berupa angka dan tidak negatif
    if (isNaN(Number(harga)) || Number(harga) < 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Harga harus berupa angka dan tidak boleh negatif",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah stok berupa angka dan tidak negatif
    if (!Number.isInteger(Number(stok)) || Number(stok) < 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Stok harus berupa angka bulat dan tidak boleh negatif",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah status sesuai pilihan yang tersedia
    if (!["Tersedia", "Tidak Tersedia"].includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Status harus Tersedia atau Tidak Tersedia",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah data kost tersedia di database
    const kost = await prisma.tb_kost.findUnique({
      where: {
        id_kost: Number(id_kost),
      },
    });

    // Mengirim respons jika data kost tidak ditemukan
    if (!kost) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kost tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Mengambil data kamar terakhir untuk membuat ID kamar berikutnya
    const kamarTerakhir = await prisma.tb_kamar.findFirst({
      orderBy: {
        id_kamar: "desc",
      },
    });

    // Membuat ID kamar secara otomatis
    const nomorId = kamarTerakhir
      ? Number(kamarTerakhir.id_kamar.replace("K", "")) + 1
      : 1;

    const id_kamar = `K${String(nomorId).padStart(3, "0")}`;

    // Menambahkan data kamar ke database
    const kamar = await prisma.tb_kamar.create({
      data: {
        id_kamar,
        id_kost: Number(id_kost),
        nomor_kamar,
        tipe_kamar,
        harga: Number(harga),
        satuan_harga,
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
        meta: {
          total: 1,
          code: 201,
          status: "success",
          timestamp: new Date().toISOString(),
        },
      },
      { status: 201 },
    );
  } catch (error) {
    // Mengirim respons jika terjadi kesalahan pada server
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menambahkan data kamar",
        error: error instanceof Error ? error.message : "Terjadi kesalahan",
      },
      { status: 500 },
    );
  }
};

// PUT: Mengubah data kamar berdasarkan ID kamar
export const PUT = async (request: NextRequest) => {
  try {
    // Mengambil data dari request body
    const body = await request.json();

    // Mengambil nilai setiap field dari request body
    const {
      id_kamar,
      id_kost,
      nomor_kamar,
      tipe_kamar,
      harga,
      satuan_harga,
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
      satuan_harga === undefined ||
      satuan_harga === null ||
      satuan_harga === "" ||
      stok === undefined ||
      !status;

    // Mengirim respons jika ada data wajib yang belum diisi
    if (check) {
      return NextResponse.json(
        {
          success: false,
          message:
            "ID kamar, ID kost, nomor kamar, harga, satuan harga, stok, dan status wajib diisi",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah satuan harga sesuai pilihan yang tersedia
    if (!["Bulanan", "Tahunan"].includes(satuan_harga)) {
      return NextResponse.json(
        {
          success: false,
          message: "Satuan harga harus Bulanan atau Tahunan",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah ID kost berupa angka positif
    if (!Number.isInteger(Number(id_kost)) || Number(id_kost) <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "ID kost harus berupa angka positif",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah harga berupa angka dan tidak negatif
    if (isNaN(Number(harga)) || Number(harga) < 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Harga harus berupa angka dan tidak boleh negatif",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah stok berupa angka dan tidak negatif
    if (!Number.isInteger(Number(stok)) || Number(stok) < 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Stok harus berupa angka bulat dan tidak boleh negatif",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah status sesuai pilihan yang tersedia
    if (!["Tersedia", "Tidak Tersedia"].includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Status harus Tersedia atau Tidak Tersedia",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah data kost tersedia di database
    const kost = await prisma.tb_kost.findUnique({
      where: {
        id_kost: Number(id_kost),
      },
    });

    // Mengirim respons jika data kost tidak ditemukan
    if (!kost) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kost tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Memeriksa apakah data kamar tersedia di database
    const kamarLama = await prisma.tb_kamar.findUnique({
      where: {
        id_kamar,
      },
    });

    // Mengirim respons jika data kamar tidak ditemukan
    if (!kamarLama) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kamar tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Mengubah data kamar di database
    const kamar = await prisma.tb_kamar.update({
      where: {
        id_kamar,
      },
      data: {
        id_kost: Number(id_kost),
        nomor_kamar,
        tipe_kamar,
        harga: Number(harga),
        satuan_harga,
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
        meta: {
          total: 1,
          code: 200,
          status: "success",
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    // Mengirim respons jika terjadi kesalahan pada server
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengubah data kamar",
        error: error instanceof Error ? error.message : "Terjadi kesalahan",
      },
      { status: 500 },
    );
  }
};

// DELETE: Menghapus data kamar berdasarkan ID kamar
export const DELETE = async (request: NextRequest) => {
  try {
    // Mengambil ID kamar dari query parameter
    const { searchParams } = new URL(request.url);
    const id_kamar = searchParams.get("id_kamar");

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

    // Memeriksa apakah data kamar tersedia di database
    const kamar = await prisma.tb_kamar.findUnique({
      where: {
        id_kamar,
      },
    });

    // Mengirim respons jika data kamar tidak ditemukan
    if (!kamar) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kamar tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Memeriksa apakah kamar masih memiliki data booking
    const booking = await prisma.tb_booking.findFirst({
      where: {
        id_kamar,
      },
    });

    // Mengirim respons jika kamar masih memiliki data booking
    if (booking) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Data kamar tidak dapat dihapus karena masih memiliki data booking",
        },
        { status: 400 },
      );
    }

    // Menghapus data kamar dari database
    await prisma.tb_kamar.delete({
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
        meta: {
          total: 1,
          code: 200,
          status: "success",
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    // Mengirim respons jika terjadi kesalahan pada server
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menghapus data kamar",
        error: error instanceof Error ? error.message : "Terjadi kesalahan",
      },
      { status: 500 },
    );
  }
};
