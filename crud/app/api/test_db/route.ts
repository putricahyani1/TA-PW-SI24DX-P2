// Mengimpor Prisma untuk menghubungkan API dengan database
import { prisma } from "@/lib/prisma";
import { error } from "next/dist/build/output/log";
// Mengimpor NextResponse untuk mengirim respons API
import { NextResponse } from "next/server";

// GET: Menguji koneksi database P-KOST
export const GET = async () => {
    try {
        // Mengambil seluruh data pengguna dari tabel tb_user
        const user = await prisma.tb_user.findMany();

        // Mengirim respons jika data berhasil diambil
        return NextResponse.json(
            {
                success: true,
                message: user.length === 0
                    ? "Data pengguna tidak ada"
                    : "Data pengguna berhasil diambil",
                data: user,
                meta: {
                    total: user.length,
                    code: 200,
                    status: "success",
                    timestamp: new Date().toISOString()
                }
            },
            { status: 200 }
        );
    } 
    // Menampilkan error pada terminal
    catch(error) {
        console.error("Error GET pengguna:", error);

        // Mengirim respons jika terjadi kesalahan
        return NextResponse.json( 
            {
                success: false,
                message: "Gagal mengambil data pengguna"
            },
            { status: 500 }
        );
    }
}; 