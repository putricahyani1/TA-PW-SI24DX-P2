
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

