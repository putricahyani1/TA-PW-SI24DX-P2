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



 // POST: Menambahkan data booking baru
export const POST = async (request: NextRequest) => {
  try {
    // Mengambil data yang dikirim melalui request body
    const body = await request.json();

    // Mengambil data booking dari request body
    const {
      id_kamar,
      nama_pemesan,
      noHp,
      tanggal_masuk,
      lama_sewa,
      total_harga,
    } = body;

    // Memeriksa apakah seluruh data wajib sudah diisi
    const check =
      !id_kamar ||
      !nama_pemesan ||
      !noHp ||
      !tanggal_masuk ||
      lama_sewa === undefined ||
      total_harga === undefined;

    // Mengirim respons jika ada data wajib yang belum diisi
    if (check) {
      return NextResponse.json(
        {
          success: false,
          message: "Data booking belum lengkap",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah lama sewa dan total harga berupa angka positif
    if (
      !Number.isInteger(Number(lama_sewa)) ||
      Number(lama_sewa) <= 0 ||
      !Number.isInteger(Number(total_harga)) ||
      Number(total_harga) <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Lama sewa dan total harga harus berupa angka positif",
        },
        { status: 400 },
      );
    }

    // Memeriksa apakah tanggal masuk valid
    const tanggalMasuk = new Date(tanggal_masuk);

    if (isNaN(tanggalMasuk.getTime())) {
      return NextResponse.json(
        {
          success: false,
          message: "Tanggal masuk tidak valid",
        },
        { status: 400 },
      );
    }

    // Mencari data kamar berdasarkan ID kamar
    const cariKamar = await prisma.tb_kamar.findUnique({
      where: {
        id_kamar,
      },
    });

    // Memeriksa apakah data kamar ditemukan
    if (!cariKamar) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kamar tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Memeriksa apakah kamar sudah terhubung dengan data kost
    if (cariKamar.id_kost === null) {
      return NextResponse.json(
        {
          success: false,
          message: "Kamar belum terhubung dengan data kost",
        },
        { status: 400 },
      );
    }

    // Mencari data kost berdasarkan ID kost milik kamar
    const cariKost = await prisma.tb_kost.findUnique({
      where: {
        id_kost: cariKamar.id_kost,
      },
    });

    // Memeriksa apakah data kost ditemukan
    if (!cariKost) {
      return NextResponse.json(
        {
          success: false,
          message: "Data kost tidak ditemukan",
        },
        { status: 404 },
      );
    }

    // Menambahkan data booking baru ke tabel tb_booking
    const booking = await prisma.tb_booking.create({
      data: {
        id_kamar,
        nama_pemesan,
        noHp,
        // Mengambil nama kost langsung dari database
        nama_kost: cariKost.nama_kost,
        // Mengambil nomor kamar langsung dari database
        nomor_kamar: cariKamar.nomor_kamar,
        tanggal_masuk: tanggalMasuk,
        lama_sewa: Number(lama_sewa),
        total_harga: Number(total_harga),
        status: "Menunggu",
      },
    });

    // Mengirim respons jika data booking berhasil ditambahkan
    return NextResponse.json(
      {
        success: true,
        message: "Data booking berhasil ditambahkan",
        data: booking,
        meta: {
          code: 201,
          status: "success",
          timestamp: new Date().toISOString(),
        },
      },
      { status: 201 },
    );
  } catch (error) {
    // Menampilkan pesan error pada terminal jika gagal mengambil atau menambahkan data booking
    console.error("Error POST booking:", error);

    // Mengirim respons jika gagal menambahkan data booking
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menambahkan data booking",
      },
      { status: 500 },
    );
  }
};

// PUT: Mengubah data booking dan mengatur stok kamar berdasarkan status booking
export const PUT = async (request: NextRequest) => {
  try {
    // Mengambil data booking yang dikirim melalui request
    const body = await request.json();
    const {
      id,
      nama_pemesan,
      noHp,
      tanggal_masuk,
      lama_sewa,
      total_harga,
      status,
    } = body;

    // Memastikan seluruh data wajib sudah diisi
    if (
      !id ||
      !nama_pemesan ||
      !noHp ||
      !tanggal_masuk ||
      !lama_sewa ||
      !total_harga ||
      !status
    ) {
      return NextResponse.json(
        { success: false, message: "Semua data booking wajib diisi" },
        { status: 400 }
      );
    }

    // Memastikan ID, lama sewa, dan total harga berupa angka yang valid
    if (
      !Number.isInteger(Number(id)) ||
      Number(id) <= 0 ||
      !Number.isInteger(Number(lama_sewa)) ||
      Number(lama_sewa) <= 0 ||
      !Number.isInteger(Number(total_harga)) ||
      Number(total_harga) <= 0
    ) {
      return NextResponse.json(
        { success: false, message: "ID, lama sewa, dan total harga harus berupa angka positif" },
        { status: 400 }
      );
    }

    // Memastikan tanggal masuk merupakan tanggal yang valid
    const tanggal = new Date(tanggal_masuk);

    if (isNaN(tanggal.getTime())) {
      return NextResponse.json(
        { success: false, message: "Tanggal masuk tidak valid" },
        { status: 400 }
      );
    }

    // Memastikan status booking sesuai pilihan yang tersedia
    const statusValid = ["Menunggu", "Diterima", "Ditolak", "Dibatalkan"];

    if (!statusValid.includes(status)) {
      return NextResponse.json(
        { success: false, message: "Status booking tidak valid" },
        { status: 400 }
      );
    }

    // Menjalankan perubahan booking dan stok dalam satu transaksi
    const booking = await prisma.$transaction(async (tx) => {
      // Mencari data booking berdasarkan ID
      const cariBooking = await tx.tb_booking.findUnique({
        where: { id: Number(id) },
      });

      if (!cariBooking) {
        throw new Error("BOOKING_NOT_FOUND");
      }

      // Mencari data kamar berdasarkan ID kamar pada booking
      const cariKamar = await tx.tb_kamar.findUnique({
        where: { id_kamar: cariBooking.id_kamar },
      });

      if (!cariKamar) {
        throw new Error("KAMAR_NOT_FOUND");
      }

      // Memastikan kamar sudah terhubung dengan data kost
      if (cariKamar.id_kost === null) {
        throw new Error("KOST_NOT_FOUND");
      }

      // Mengambil nama kost berdasarkan ID kost dari data kamar
      const cariKost = await tx.tb_kost.findUnique({
        where: { id_kost: cariKamar.id_kost },
      });

      if (!cariKost) {
        throw new Error("KOST_NOT_FOUND");
      }

      // Mengurangi stok ketika status booking berubah menjadi Diterima
      if (cariBooking.status !== "Diterima" && status === "Diterima") {
        if (cariKamar.stok <= 0) {
          throw new Error("STOK_HABIS");
        }

        await tx.tb_kamar.update({
          where: { id_kamar: cariKamar.id_kamar },
          data: { stok: { decrement: 1 } },
        });
      }

      // Menambah stok ketika booking yang Diterima berubah menjadi Dibatalkan
      if (
        cariBooking.status === "Diterima" &&
        status === "Dibatalkan"
      ) {
        await tx.tb_kamar.update({
          where: { id_kamar: cariKamar.id_kamar },
          data: { stok: { increment: 1 } },
        });
      }

      // Mengubah data booking menggunakan nama kost dan nomor kamar dari database
      return await tx.tb_booking.update({
        where: { id: Number(id) },
        data: {
          nama_pemesan,
          noHp,
          nama_kost: cariKost.nama_kost,
          nomor_kamar: cariKamar.nomor_kamar,
          tanggal_masuk: tanggal,
          lama_sewa: Number(lama_sewa),
          total_harga: Number(total_harga),
          status,
        },
      });
    });

    // Mengirim respons jika data booking berhasil diubah
    return NextResponse.json(
      {
        success: true,
        message: "Data booking berhasil diubah",
        data: booking,
      },
      { status: 200 }
    );
  } catch (error: any) {
    // Menangani kesalahan berdasarkan kondisi yang terjadi
    if (error.message === "BOOKING_NOT_FOUND") {
      return NextResponse.json(
        { success: false, message: "Data booking tidak ditemukan" },
        { status: 404 }
      );
    }

    if (error.message === "KAMAR_NOT_FOUND") {
      return NextResponse.json(
        { success: false, message: "Data kamar tidak ditemukan" },
        { status: 404 }
      );
    }

    if (error.message === "KOST_NOT_FOUND") {
      return NextResponse.json(
        { success: false, message: "Data kost tidak ditemukan atau belum terhubung" },
        { status: 404 }
      );
    }

    if (error.message === "STOK_HABIS") {
      return NextResponse.json(
        { success: false, message: "Stok kamar sudah habis" },
        { status: 400 }
      );
    }

    // Menangani kesalahan lainnya
    return NextResponse.json(
      { success: false, message: "Terjadi kesalahan saat mengubah data booking" },
      { status: 500 }
    );
  }
};

// DELETE: Menghapus data booking berdasarkan ID
export const DELETE = async (request: NextRequest) => {
  try {
    // Mengambil ID booking dari request body
    const body = await request.json();
    const { id } = body;

    // Memeriksa apakah ID sudah diisi
    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "ID booking harus diisi",
        },
        { status: 400 },
      );
    }

    // Menghapus data booking dan mengatur stok kamar dalam satu transaksi
    await prisma.$transaction(async (tx) => {
      // Mencari data booking berdasarkan ID
      const cariBooking = await tx.tb_booking.findUnique({
        where: { id: Number(id) },
      });

      // Memeriksa apakah data booking ditemukan
      if (!cariBooking) {
        throw new Error("BOOKING_NOT_FOUND");
      }

      // Mengembalikan stok jika booking yang dihapus berstatus Diterima
      if (cariBooking.status === "Diterima") {
        // Mencari kamar berdasarkan ID kamar milik booking
        const cariKamar = await tx.tb_kamar.findUnique({
          where: {
            id_kamar: cariBooking.id_kamar,
          },
        });

        // Memeriksa apakah data kamar ditemukan
        if (!cariKamar) {
          throw new Error("KAMAR_NOT_FOUND");
        }

        // Menambahkan kembali stok kamar sebanyak satu
        await tx.tb_kamar.update({
          where: {
            id_kamar: cariBooking.id_kamar,
          },
          data: {
            stok: {
              increment: 1,
            },
          },
        });
      }

      // Menghapus data booking berdasarkan ID
      await tx.tb_booking.delete({
        where: { id: Number(id) },
      });
    });

    // Mengirimkan response jika data booking berhasil dihapus
    return NextResponse.json(
      {
        success: true,
        message: "Data booking berhasil dihapus",
        meta: {
          code: 200,
          status: "success",
          timestamp: new Date().toISOString(),
        },
      },
      { status: 200 },
    );
  } catch (error) {
    // Menampilkan pesan error pada terminal jika gagal menghapus data booking
    console.error("Error DELETE booking:", error);

    // Mengirimkan response sesuai jenis kesalahan
    if (error instanceof Error) {
      if (error.message === "BOOKING_NOT_FOUND") {
        return NextResponse.json(
          {
            success: false,
            message: "Data booking tidak ditemukan",
          },
          { status: 404 },
        );
      }

      if (error.message === "KAMAR_NOT_FOUND") {
        return NextResponse.json(
          {
            success: false,
            message: "Data kamar tidak ditemukan",
          },
          { status: 404 },
        );
      }
    }

    // Mengirimkan response jika gagal menghapus data booking
    return NextResponse.json(
      {
        success: false,
        message: "Gagal menghapus data booking",
      },
      { status: 500 },
    );
  }
};

