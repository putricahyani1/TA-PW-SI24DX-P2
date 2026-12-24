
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
