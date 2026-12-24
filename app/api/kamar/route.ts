
// Mengimpor Prisma untuk mengakses database
import { prisma } from "@/lib/prisma";
// Mengimpor NextResponse untuk mengirim respons API
import { NextRequest, NextResponse } from "next/server";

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


// POST: Menambahkan data kamar ke database
export const POST = async (request: NextRequest) => {
    try {
        // Mengambil data yang dikirim melalui request body
        const body = await request.json();

        // Mengambil nilai setiap field dari request body
        const { nomor_kamar, tipe_kamar, harga, stok, fasilitas, status } = body;

        // Memeriksa apakah nomor kamar, harga, stok, dan status sudah diisi
        const check = !nomor_kamar || harga === undefined || stok === undefined || !status;

        // Memeriksa apakah ada data wajib yang belum diisi pengguna
        if (check) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Nomor kamar, harga, stok, dan status wajib diisi"
                },
                { status: 400 }
            );
        }

        // Memeriksa apakah harga dan stok berupa angka
        if (!Number.isInteger(Number(harga)) || !Number.isInteger(Number(stok))) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Harga dan stok harus berupa angka"
                },
                { status: 400 }
            );
        }

        // Menambahkan data kamar baru ke tabel tb_kamar
        const kamar = await prisma.tb_kamar.create({
            data: {
                nomor_kamar,
                tipe_kamar,
                harga: Number(harga),
                stok: Number(stok),
                fasilitas,
                status
            }
        });

        // Mengirim respons jika data kamar berhasil ditambahkan
        return NextResponse.json(
            {
                success: true,
                message: "Data kamar berhasil ditambahkan",
                data: kamar
            },
            { status: 201 }
        );

    } catch (error) {
        // Menampilkan error POST kamar pada terminal
        console.error("Error POST kamar:", error);

        // Mengirim respons jika gagal menambahkan data kamar
        return NextResponse.json(
            {
                success: false,
                message: "Gagal menambahkan data kamar"
            },
            { status: 500 }
        );
    }
};


// PUT: Mengubah data kamar yang sudah ada di database
export const PUT = async (request: NextRequest) => {
    try {
        // Mengambil data yang dikirim melalui request body
        const body = await request.json();

        // Mengambil nilai setiap field dari request body
        const { id, nomor_kamar, tipe_kamar, harga, stok, fasilitas, status } = body;

        // Memeriksa apakah ID, nomor kamar, harga, stok, dan status sudah diisi
        const check = !id || !nomor_kamar || harga === undefined || stok === undefined || !status;

        // Memeriksa apakah ada data wajib yang belum diisi pengguna
        if (check) {
            return NextResponse.json(
                {
                    success: false,
                    message: "ID, nomor kamar, harga, stok, dan status wajib diisi"
                },
                { status: 400 }
            );
        }

        // Memeriksa apakah harga dan stok berupa angka
        if (!Number.isInteger(Number(harga)) || !Number.isInteger(Number(stok))) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Harga dan stok harus berupa angka"
                },
                { status: 400 }
            );
        }

        // Mencari data kamar berdasarkan ID yang dikirim
        const cariKamar = await prisma.tb_kamar.findUnique({
            where: {
                id: Number(id)
            }
        });

        // Memeriksa apakah data kamar ditemukan
        if (!cariKamar) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Data kamar tidak ditemukan"
                },
                { status: 404 }
            );
        }

        // Mengubah data kamar berdasarkan ID
        const kamar = await prisma.tb_kamar.update({
            where: {
                id: Number(id)
            },
            data: {
                nomor_kamar,
                tipe_kamar,
                harga: Number(harga),
                stok: Number(stok),
                fasilitas,
                status
            }
        });

        // Mengirim respons jika data kamar berhasil diubah
        return NextResponse.json(
            {
                success: true,
                message: "Data kamar berhasil diubah",
                data: kamar
            },
            { status: 200 }
        );

    } catch (error) {
        // Menampilkan error PUT kamar pada terminal
        console.error("Error PUT kamar:", error);

        // Mengirim respons jika gagal mengubah data kamar
        return NextResponse.json(
            {
                success: false,
                message: "Gagal mengubah data kamar"
            },
            { status: 500 }
        );
    }
};


// DELETE: Menghapus data kamar dari database
export const DELETE = async (request: NextRequest) => {
    try {
        // Mengambil data yang dikirim melalui request body
        const body = await request.json();

        // Mengambil nilai ID dari request body
        const { id } = body;

        // Memeriksa apakah ID data kamar sudah diisi
        if (!id) {
            return NextResponse.json(
                {
                    success: false,
                    message: "ID kamar wajib diisi"
                },
                { status: 400 }
            );
        }

        // Mencari data kamar berdasarkan ID yang dikirim
        const cariKamar = await prisma.tb_kamar.findUnique({
            where: {
                id: Number(id)
            }
        });

        // Memeriksa apakah data kamar ditemukan
        if (!cariKamar) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Data kamar tidak ditemukan"
                },
                { status: 404 }
            );
        }

        // Menghapus data kamar berdasarkan ID
        const kamar = await prisma.tb_kamar.delete({
            where: {
                id: Number(id)
            }
        });

        // Mengirim respons jika data kamar berhasil dihapus
        return NextResponse.json(
            {
                success: true,
                message: "Data kamar berhasil dihapus",
                data: kamar
            },
            { status: 200 }
        );

    } catch (error) {
        // Menampilkan error DELETE kamar pada terminal
        console.error("Error DELETE kamar:", error);

        // Mengirim respons jika gagal menghapus data kamar
        return NextResponse.json(
            {
                success: false,
                message: "Gagal menghapus data kamar"
            },
            { status: 500 }
        );
    }
};

