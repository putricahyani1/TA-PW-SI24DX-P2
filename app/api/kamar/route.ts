
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// fungsi GET untuk menampilkan data kamar
export async function GET() {
  try {
    // mengambil seluruh data kamar dari database
    const data = await prisma.tb_kamar.findMany();

    // mengirimkan response jika berhasil
    return NextResponse.json({
      success: true,
      message: "Berhasil menampilkan data kamar",
      data: data,
    });
  } catch (error) {
    // mengirimkan response jika terjadi kesalahan
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menampilkan data kamar",
      },
      { status: 500 }
    );
  }
}
