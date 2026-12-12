// Mengimpor Prisma untuk menghubungkan API dengan database
import { prisma } from "@/lib/prisma";
// Mengimpor NextResponse untuk mengirim respons API
import { NextResponse } from "next/server";

// GET: Menguji koneksi database P-KOST
export const GET = async () => {
    try {
        // Mengambil seluruh data pengguna dari tabel tb_user
        const user = await prisma.tb_user.findMany();
    }
}; 