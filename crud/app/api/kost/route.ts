// Mengimpor Prisma untuk mengakses database
import { prisma } from "@/lib/prisma";
// Mengimpor NextResponse untuk mengirim respons API
// dan NextResponse untuk mengirim respons API
import { NextRequest, NextResponse } from "next/server";

// GET: Menampilkan seluruh data kost dari database
export const GET = async () => {
    try {
        // Mengambil seluruh data kost dari tabel tb_kost
        const kost = await prisma.tb_kost.findMany();

        // Mengirim respons jika data kost berhasil diambil
        return NextResponse.json(
            {
                success: true,
                message: kost.length === 0
                    ? "Data kost belum tersedia"
                    : "Data kost berhasil ditampilkan",
                data: kost,
                // meta digunakan untuk menyimpan informasi tambahan tentang respons API.
                meta: {
                
                    total: kost.length,
                    code: 200,
                    status: "success",
                    timestamp: new Date().toISOString()
                }
            },
            { status: 200 }
        );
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

// POST: Menambahkan data kost ke database
export const POST = async (request: NextRequest) => {
    try {
        // Mengambil data yang dikirim melalui request body
        const body = await request.json();

        // Mengambil nilai setiap field dari request body
        const { nama_kost, alamat, deskripsi, fasilitas, noHp } = body;

        // Memeriksa apakah nama kost, alamat, dan nomor HP sudah diisi
        // memeriksa apakah nama_kost kosong(!) atau(||) alamat kosong atau noHP kosong
        const check = !nama_kost || !alamat || !noHp;

        // Memeriksa apakah ada data yang wajib diisi belum disis pengguna
        if (check) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Nama kost, alamat, dan nomor HP wajib diisi"
                },
                { status: 400 }
            );
        }

        // Menambahkan data kost baru ke tabel tb_kost
        // prisma.tb_kost.create() digunakan untuk menambahkan data baru ke tabel tb_kost.
        const kost = await prisma.tb_kost.create({
            // didalam data ini berisi data yg akan di simpn
            data: {
                nama_kost,
                alamat,
                deskripsi,
                fasilitas,
                noHp
            }
        });

        // setelah menambahkan data kost baru, 
        // sekarang mengirim respons jika data kost berhasil ditambahkan
        return NextResponse.json(
            {
                success: true,
                message: "Data kost berhasil ditambahkan",
                data: kost
            },
            { status: 201 }
        );

        } catch (error) {
            // Menampilkan error POST kost pada terminal
            console.error("Error POST kost:", error); 

            // Mengirim respons jika gagal menambahkan data kost
            return NextResponse.json(
                {
                    success: false,
                    message: "Gagal menambahkan data kost"
                },
                { status: 500 }
            );

        }
};


// PUT: Mengubah data kost yang sudah ada di database
export const PUT = async (request: NextRequest) => {
    try {
        // Mengambil data yang dikirim melalui request body
        const body = await request.json();

        // Mengambil nilai setiap field/tabel dari request body
        const { id, nama_kost, alamat, deskripsi, fasilitas, noHp } = body;

        // Memeriksa apakah ID, nama kost, alamat, dan nomor HP sudah diisi
        // krena id, nama_kost, alamat, dan noHp adalah data yang wajib harus diisi
        const check = !id || !nama_kost || !alamat || !noHp;

        // Memeriksa dan memberikan respons apakah ada data yg wajib isi blm diisi pengguna
        if (check) {
            return NextResponse.json(
                {
                    success: false,
                    message: "ID, nama kost, alamat, dan nomor HP wajib diisi"
                },
                { status: 400 }
            );
        }

        // Mencari data kost berdasarkan ID yang dikirim
        const cariKost = await prisma.tb_kost.findUnique({
            where: {
                id: Number(id)
            }
        });

        // Memeriksa apakah data kost ditemukan
        if (!cariKost) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Data kost tidak ditemukan"
                },
                { status: 404 }
            );
        }

        // Mengubah data kost berdasarkan ID
        const kost = await prisma.tb_kost.update({
            where: {
                id: Number(id)
            },
            data: {
                nama_kost,
                alamat,
                deskripsi,
                fasilitas,
                noHp
            }
        });

        // Mengirim respons jika data kost berhasil diubah
        return NextResponse.json(
            {
                success: true,
                message: "Data kost berhasil diubah",
                data: kost
            },
            { status: 200 }
        );

    } catch (error) {
        // Menampilkan error PUT kost pada terminal
        console.error("Error PUT kost:", error);

        // Mengirim respons jika gagal mengubah data kost
        return NextResponse.json(
            {
                success: false,
                message: "Gagal mengubah data kost"
            },
            { status: 500 }
        );
    }
};

// DELETE: Menghapus data kost dari database
export const DELETE = async (request: NextRequest) => {
    try {
        // Mengambil data yang dikirim melalui request body
        const body = await request.json();

        // Mengambil nilai ID dari request body
        const { id } = body;

        // Memeriksa apakah ID data kost sudah diisi
        if (!id) {
            return NextResponse.json(
                {
                    success: false,
                    message: "ID kost wajib diisi"
                },
                { status: 400 }
            );
        }        

        // Mencari data kost berdasarkan ID yang dikirim
        const cariKost = await prisma.tb_kost.findUnique({
            where: {
                id: Number(id)
            }
        });

        // Memeriksa apakah data kost ditemukan
        if (!cariKost) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Data kost tidak ditemukan"
                },
                { status: 404 }
            );
        }

        // Menghapus data kost berdasarkan ID
        const kost = await prisma.tb_kost.delete({
            where: {
                id: Number(id)
            }
        });

        // Mengirim respons jika data kost berhasil dihapus
        return NextResponse.json(
            {
                success: true,
                message: "Data kost berhasil dihapus",
                data: kost
            },
            { status: 200 }
        );
      // Menangani kesalahan jika proses DELETE gagal  
    } catch (error) {
        // Menampilkan error DELETE kost pada terminal
        console.error("Error DELETE kost:", error);

         // Mengirim respons jika gagal menghapus data kost
        return NextResponse.json(
             {
            success: false,
            message: "Gagal menghapus data kost"
        },
        { status: 500 }
    );
    }
};