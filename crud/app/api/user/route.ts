// Mengimpor Prisma untuk mengakses database
import { prisma } from "@/lib/prisma";
// Mengimpor NextResponse untuk mengirim respons API
import { NextRequest, NextResponse } from "next/server";

// Mengimpor bcrypt untuk melakukan hashing password
import bcrypt from "bcrypt";

// GET: Menampilkan seluruh data pengguna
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

    } catch (error) {
        // Menampilkan error pada terminal
        console.error("Error GET pengguna:", error);

        // Mengirim respons jika gagal mengambil data pengguna
        return NextResponse.json(
            {
                success: false,
                message: "Gagal mengambil data pengguna"
            },
            { status: 500 }
        );
    };
}


// POST: Menambahkan data pengguna baru
export const POST = async (request: NextRequest) => {
    try {
        // Membaca data yang dikirim melalui request body
        const body = await request.json();
        const { nama, email, password, role, noHp } = body;
        
        // Mengambil data pengguna dari request body
        const check = !nama || !email || !password || !role;

        // Jika check bernilai true, berarti ada data yang kosong
        if (check) {
            return NextResponse.json({
                success: false,
                message: "Nama, email, password, dan role wajib diisi",
                meta: {
                    code: 400,
                }
            },
            { status: 400 }
        );
    }

        // Mencari pengguna berdasarkan email yang dikirim
        const checkEmail = await prisma.tb_user.findUnique({
            where: {
                email: email
            }
        });

        // Memeriksa apakah email sudah digunakan
        if (checkEmail) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Email sudah terdaftar"
                },
                { status: 400 }
            );
        } 

        // Mengubah password menjadi bentuk hash sebelum disimpan
        const passwordHash = await bcrypt.hash(password, 10);

    } catch (error) {
         // Menampilkan error POST pada terminal
        console.error("Error POST pengguna:", error);

         // Mengirim respons jika gagal menambahkan pengguna
        return NextResponse.json(
            {
                success: false,
                message: "Gagal menambahkan data pengguna"
            },
            { status: 500 }
            );
        }
};