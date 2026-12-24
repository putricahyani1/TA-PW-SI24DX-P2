
// Mengimpor Prisma untuk mengakses database
import { prisma } from "@/lib/prisma";
// Mengimpor NextRequest dan NextResponse untuk mengelola request dan response API
import { NextRequest, NextResponse } from "next/server";

// GET: Menampilkan seluruh data booking dari database
export const GET = async () => {
  try {
    // Mengambil seluruh data booking dari tabel tb_booking
    const booking = await prisma.tb_booking.findMany();

    // Mengirimkan response jika data booking berhasil diambil
    return NextResponse.json(
      {
        success: true,
        message:
          booking.length === 0
            ? "Data booking belum tersedia"
            : "Data booking berhasil ditampilkan",
        data: booking,
        meta: {
          total: booking.length,
          code: 200,
          status: "success",
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    // Menampilkan pesan error pada terminal jika gagal mengambil data booking
    console.error("Error GET booking:", error);

    // Mengirimkan response jika gagal mengambil data booking
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil data booking",
      },
      { status: 500 },
    );
  }
};


// POST: Menambahkan data booking baru
export const POST = async (request: NextRequest) => {
  try {
    // Mengambil data yang dikirim melalui request body
    const body = await request.json();

    // Mengambil masing-masing data booking dari request body
    const {
      id_kamar,
      nama_pemesan,
      noHp,
      nama_kost,
      nomor_kamar,
      tanggal_masuk,
      lama_sewa,
      total_harga,
    } = body;

    // Memeriksa apakah seluruh data wajib sudah diisi
    const check =
      !id_kamar ||
      !nama_pemesan ||
      !noHp ||
      !nama_kost ||
      !nomor_kamar ||
      !tanggal_masuk ||
      !lama_sewa ||
      !total_harga;

    // Mengirimkan response jika ada data wajib yang belum diisi
    if (check) {
      return NextResponse.json(
        {
          success: false,
          message: "Data booking belum lengkap",
        },
        { status: 400 },
      );
    }

    // Menambahkan data booking baru ke tabel tb_booking
    const booking = await prisma.tb_booking.create({
      data: {
        id_kamar: Number(id_kamar),
        nama_pemesan,
        noHp,
        nama_kost,
        nomor_kamar,
        tanggal_masuk: new Date(tanggal_masuk),
        lama_sewa: Number(lama_sewa),
        total_harga: Number(total_harga),
        status: "Menunggu",
      },
    });

    // Mengirimkan response jika data booking berhasil ditambahkan
    return NextResponse.json(
      {
        success: true,
        message: "Data booking berhasil ditambahkan",
        data: booking,
        meta: {
          code: 201,
          status: "success",
          timestamp: new Date().toISOString(),
        },
      },
      { status: 201 },
    );
  } catch (error) {
    // Menampilkan pesan error pada terminal jika gagal menambahkan data booking
    console.error("Error POST booking:", error);

    // Mengirimkan response jika gagal menambahkan data booking
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menambahkan data booking",
      },
      { status: 500 },
    );
  }
};


// PUT: Mengubah data booking berdasarkan ID
export const PUT = async (request: NextRequest) => {
  try {
    // Mengambil data yang dikirim melalui request body
    const body = await request.json();

    // Mengambil ID dan data booking dari request body
    const {
      id,
      nama_pemesan,
      noHp,
      nama_kost,
      nomor_kamar,
      tanggal_masuk,
      lama_sewa,
      total_harga,
      status,
    } = body;

    // Memeriksa apakah ID dan data wajib sudah diisi
    const check =
      !id ||
      !nama_pemesan ||
      !noHp ||
      !nama_kost ||
      !nomor_kamar ||
      !tanggal_masuk ||
      !lama_sewa ||
      !total_harga ||
      !status;

    // Mengirimkan response jika ada data wajib yang belum diisi
    if (check) {
      return NextResponse.json(
        {
          success: false,
          message: "Data booking belum lengkap",
        },
        { status: 400 },
      );
    }

    // Mencari data booking berdasarkan ID
    const cariBooking = await prisma.tb_booking.findUnique({
      where: { id: Number(id) },
    });

    // Memeriksa apakah data booking ditemukan
    if (!cariBooking) {
      return NextResponse.json(
        {
          success: false,
          message: "Data booking tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Mengubah data booking berdasarkan ID
    const booking = await prisma.tb_booking.update({
      where: { id: Number(id) },
      data: {
        nama_pemesan,
        noHp,
        nama_kost,
        nomor_kamar,
        tanggal_masuk: new Date(tanggal_masuk),
        lama_sewa: Number(lama_sewa),
        total_harga: Number(total_harga),
        status,
      },
    });

    // Mengirimkan response jika data booking berhasil diubah
    return NextResponse.json(
      {
        success: true,
        message: "Data booking berhasil diubah",
        data: booking,
        meta: {
          code: 200,
          status: "success",
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    // Menampilkan pesan error pada terminal jika gagal mengubah data booking
    console.error("Error PUT booking:", error);

    // Mengirimkan response jika gagal mengubah data booking
    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengubah data booking",
      },
      { status: 500 },
    );
  }
};


// DELETE: Menghapus data booking berdasarkan ID
export const DELETE = async (request: NextRequest) => {
  try {
    // Mengambil ID booking dari request body
    const body = await request.json();
    const { id } = body;

    // Memeriksa apakah ID sudah diisi
    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "ID booking harus diisi",
        },
        { status: 400 },
      );
    }

    // Mencari data booking berdasarkan ID
    const cariBooking = await prisma.tb_booking.findUnique({
      where: { id: Number(id) },
    });

    // Memeriksa apakah data booking ditemukan
    if (!cariBooking) {
      return NextResponse.json(
        {
          success: false,
          message: "Data booking tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Menghapus data booking berdasarkan ID
    await prisma.tb_booking.delete({
      where: { id: Number(id) },
    });

    // Mengirimkan response jika data booking berhasil dihapus
    return NextResponse.json(
      {
        success: true,
        message: "Data booking berhasil dihapus",
        meta: {
          code: 200,
          status: "success",
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    // Menampilkan pesan error pada terminal jika gagal menghapus data booking
    console.error("Error DELETE booking:", error);

    // Mengirimkan response jika gagal menghapus data booking
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menghapus data booking",
      },
      { status: 500 },
    );
  }
};


