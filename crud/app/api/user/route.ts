// Mengimpor Prisma untuk mengakses database
import { prisma } from "@/lib/prisma";
// Mengimpor NextResponse untuk mengirim respons API
import { NextRequest, NextResponse } from "next/server";
// Mengimpor bcrypt untuk melakukan hashing password
import bcrypt from "bcrypt";

// GET: Menampilkan seluruh data pengguna
// GET digunakan untuk mengambil data pengguna dari database lalu ditampilkan.
export const GET = async () => {
    try {  
        // menggunakan select untuk Mengambil data pengguna tanpa menyertakan password
        const user = await prisma.tb_user.findMany({
            select: {
                id: true,
                nama: true,
                email: true,
                role: true,
                noHp: true
            }
        });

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
// POST digunakan untuk menambahkan data pengguna baru ke database dan menyimpannya.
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
            },
            { status: 400 }
        );
    }

        // Mencari pengguna berdasarkan email yang dikirim
        const checkEmail = await prisma.tb_user.findUnique({
            where: {
                email: body.email
            }
        });

        // Memeriksa apakah email sudah digunakan
        if (checkEmail) {
            return NextResponse.json({
                    success: false,
                    message: "Email sudah terdaftar",
                    meta: {
                        code: 409,
                    }
                },{ status: 409 }
            );
        } 
        // Mengubah password menjadi bentuk hash sebelum disimpan
        const passwordHash = await bcrypt.hash(password, 10);

        // Menyimpan data pengguna baru ke tabel tb_user
        const save = await prisma.tb_user.create({
        data: {
            nama: body.nama,
            email: body.email,
            password: passwordHash,
            role: body.role,
            noHp: body.noHp || null // tanda ||, tanpa noHp akan bernilai null jika tidak diisi
        },

        // menggunakan select di prisma agar hanya mengambil kolom yang boleh ditampilkan pada respons API, sehingga password tidak akan dikirimkan kembali ke client
        // memilih data yang boleh ditampilkan pada respons API
        select: {
            id: true,
            nama: true,
            email: true,
            role: true,
            noHp: true
        }
    });
        // Mengirim respons jika data pengguna berhasil disimpan
        return NextResponse.json({
            success: true,
            message: "Data Pengguna Berhasil Disimpan",
               data: save,
                meta: {
                    code: 201,
                }
        }, {status: 201});

    }   catch (error) {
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


// PUT: Mengubah data pengguna/ mengupdate data pengguna
// PUT digunakan untuk memperbarui data pengguna.
//request menerima data yang dikirim melalui Apidog.
export const PUT = async (request: NextRequest) => {

    // membaca data yang dikirim melalui Apidog dan memvalidasi data wajib.
    // try menampung proses perubahan data.
    try {
    // Membaca data yang dikirim melalui request body
    const body = await request.json();

    // Mengambil ID dan data pengguna dari request body
    const { id, nama, email, role, noHp } = body;

    // Memeriksa apakah ID dan data wajib sudah diisi
    const check = !id || !nama || !email || !role;

    // Jika ada data yg wajib di isi kosong, kirim respons error
    if (check) {
        return NextResponse.json(
            {
                success: false,
                message: "ID, nama, email, dan role wajib diisi",
                meta: { code: 400 }
            },
            { status: 400 }
        );
    }

    // Mencari pengguna berdasarkan ID
    //findUnique() mencari satu pengguna berdasarkan ID-data unik.
    const checkUser = await prisma.tb_user.findUnique({
        where: { id: Number(id) }
    });

    // Jika pengguna tidak ditemukan, kirim respons error
    if (!checkUser) {
        return NextResponse.json(
            {
                success: false,
                message: "Data pengguna tidak ditemukan",
                meta: { code: 404 }
            },
            { status: 404 }
        );
    }

    // Mengecek apakah email sudah digunakan pengguna lain
    // findFirst() mencari pengguna yang memiliki email tersebut.
    const checkEmail = await prisma.tb_user.findFirst({
        where: {
            email: email,
            // NOT id berarti tidak menghitung ID pengguna yang sedang diedit.
            NOT: {
                id: Number(id)
            }
        }
    });

    // Jika email sudah digunakan pengguna lain
 

    if (checkEmail) {
        return NextResponse.json(
            {
                success: false,
                message: "Email sudah digunakan",
                // Jika email digunakan pengguna lain, API mengirim status 409.
                meta: { code: 409 }
            },
            { status: 409 }
        );
    }

        //Mengubah data pengguna
        // Mengubah data pengguna berdasarkan ID
    const update = await prisma.tb_user.update({
        where: {
            id: Number(id)
        },
        data: {
            nama: nama,
            email: email,
            role: role,
            noHp: noHp || null
        },
         // Memilih data yang boleh ditampilkan
        select: {
            id: true,
            nama: true,
            email: true,
            role: true,
            noHp: true
        }
    });

    // Mengirim respons jika data pengguna berhasil diubah
    return NextResponse.json(
        {
            // success: true menandakan proses berhasil.
            success: true,
            message: "Data pengguna berhasil diubah",
            // data: update menampilkan data pengguna yang sudah diperbarui.
            data: update,
            meta: {
                code: 200
                }
            },
            { status: 200 }
        );
    } catch (error) {
        // Menampilkan error PUT pada terminal
        console.error("Error PUT pengguna:", error);

        // Mengirim respons jika gagal mengubah data pengguna
        return NextResponse.json(
            {
                success: false,
                message: "Gagal mengubah data pengguna"
            },
            { status: 500 }
        );
    }
};


// DELETE: Menghapus data pengguna
// request menerima ID pengguna yang ingin dihapus.
export const DELETE = async (request: NextRequest) => {
    try {
        // Membaca data yang dikirim melalui request body
        const body = await request.json();

    // Mengambil ID pengguna dari request body
    const { id } = body;

    // Memeriksa apakah ID sudah diisi
    if (!id) {
        return NextResponse.json(
            {
                success: false,
                message: "ID pengguna wajib diisi",
                meta: { code: 400 }
            },
            { status: 400 }
        );
    }

    // Mencari pengguna berdasarkan ID
    const checkUser = await prisma.tb_user.findUnique({
        where: {
            id: Number(id)
        }
    });

    // Jika pengguna tidak ditemukan
    // tanda seru emg kode untuk membalikkan nilai true menjadi false, dan sebaliknya. Jadi jika checkUser bernilai null, maka !checkUser akan bernilai true.
    if (!checkUser) {
        return NextResponse.json(
            {
                success: false,
                message: "Data pengguna tidak ditemukan",
                meta: { code: 404 }
            },
            { status: 404 }
        );
    }

    // Menghapus data pengguna berdasarkan ID
    // prisma.tb_user.delete() digunakan untuk menghapus data pengguna.
    const hapus = await prisma.tb_user.delete({
        // where menentukan data yang akan dihapus.
        where: {
            // Number(id) mengubah ID menjadi angka sesuai tipe data di database.
            id: Number(id)
        },
         // Memilih data yang boleh ditampilkan / agar pass tidak ditampilkan dan tidak ikut di hapus, maka menggunakan select untuk memilih kolom yang boleh ditampilkan pada respons API.
        select: {
            id: true,
            nama: true,
            email: true,
            role: true,
            noHp: true
        }
    });

    // Mengirim respons jika data pengguna berhasil dihapus
    return NextResponse.json(
        {
            success: true,
            message: "Data pengguna berhasil dihapus",
            data: hapus,
            meta: {
                code: 200
            }
        },
        { status: 200 }
    );

    } catch (error) {
        // Menampilkan error DELETE pada terminal
        console.error("Error DELETE pengguna:", error);

        // Mengirim respons jika gagal menghapus pengguna
        return NextResponse.json(
            {
                success: false,
                message: "Gagal menghapus data pengguna"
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