// Mengimpor Prisma untuk mengakses database
import { prisma } from "@/lib/prisma";
// Mengimpor NextResponse untuk mengirim respons API
import { NextResponse } from "next/server";

// GET: Menampilkan seluruh data kost
export const GET = async () => {
    try {

    } catch (error) {
        // Menampilkan error GET kost pada terminal
        console.error("Error GET kost:", error);

        // Mengirim respons jika gagal mengambil data kost
        return NextResponse.json(
            {
                success: false,
                message: "Gagal mengambil data kost"
            },
            { status: 500 }
        );
    }
};