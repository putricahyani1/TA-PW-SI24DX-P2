/*
  Warnings:

  - The primary key for the `tb_kamar` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `nomor_kamar` on the `tb_kamar` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "tb_booking" ALTER COLUMN "id_kamar" SET DATA TYPE VARCHAR(20);

-- AlterTable
ALTER TABLE "tb_kamar" DROP CONSTRAINT "tb_kamar_pkey",
DROP COLUMN "nomor_kamar",
ALTER COLUMN "id_kamar" DROP DEFAULT,
ALTER COLUMN "id_kamar" SET DATA TYPE VARCHAR(20),
ADD CONSTRAINT "tb_kamar_pkey" PRIMARY KEY ("id_kamar");
DROP SEQUENCE "tb_kamar_id_kamar_seq";
