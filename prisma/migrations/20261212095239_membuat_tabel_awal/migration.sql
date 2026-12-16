-- CreateTable
CREATE TABLE "tb_user" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(100) NOT NULL,
    "email" VARCHAR(100) NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "role" VARCHAR(20) NOT NULL,
    "noHp" VARCHAR(15),

    CONSTRAINT "tb_user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tb_kost" (
    "id" SERIAL NOT NULL,
    "nama_kost" VARCHAR(100) NOT NULL,
    "alamat" VARCHAR(255) NOT NULL,
    "deskripsi" VARCHAR(500),
    "fasilitas" VARCHAR(255),
    "noHp" VARCHAR(15) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tb_kost_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tb_kamar" (
    "id" SERIAL NOT NULL,
    "nomor_kamar" VARCHAR(20) NOT NULL,
    "tipe_kamar" VARCHAR(50),
    "harga" INTEGER NOT NULL,
    "stok" INTEGER NOT NULL,
    "fasilitas" VARCHAR(255),
    "status" VARCHAR(20) NOT NULL,

    CONSTRAINT "tb_kamar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tb_booking" (
    "id" SERIAL NOT NULL,
    "nama_pemesan" VARCHAR(100) NOT NULL,
    "noHp" VARCHAR(15) NOT NULL,
    "nama_kost" VARCHAR(100) NOT NULL,
    "nomor_kamar" VARCHAR(20) NOT NULL,
    "tanggal_masuk" TIMESTAMP(3) NOT NULL,
    "lama_sewa" INTEGER NOT NULL,
    "total_harga" INTEGER NOT NULL,
    "status" VARCHAR(20) NOT NULL DEFAULT 'Menunggu',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tb_booking_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tb_user_email_key" ON "tb_user"("email");
