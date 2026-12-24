
// Mengimpor Prisma untuk mengakses database
import { prisma } from "@/lib/prisma";
// Mengimpor NextResponse untuk mengirim respons API
import { NextResponse } from "next/server";

// GET: Menampilkan seluruh data kamar dari database
export const GET = async () => {
    try {
        // Mengambil seluruh data kamar dari tabel tb_kamar
        const kamar = await prisma.tb_kamar.findMany();

        // Mengirim respons jika data kamar berhasil diambil
        return NextResponse.json(
            {
                success: true,
                message: kamar.length === 0
                    ? "Data kamar belum tersedia"
                    : "Data kamar berhasil ditampilkan",
                data: kamar,
                // meta digunakan untuk menyimpan informasi tambahan tentang respons API
                meta: {
                    total: kamar.length,
                    code: 200,
                    status: "success",
                    timestamp: new Date().toISOString()
                }
            },
            { status: 200 }
        );
    } catch (error) {
        // Menampilkan error GET kamar pada terminal
        console.error("Error GET kamar:", error);

        // Mengirim respons jika gagal mengambil data kamar
        return NextResponse.json(
            {
                success: false,
                message: "Gagal mengambil data kamar"
            },
            { status: 500 }
        );
    }
};
