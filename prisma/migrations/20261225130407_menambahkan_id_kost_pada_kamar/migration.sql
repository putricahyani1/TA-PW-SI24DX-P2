/*
  Warnings:

  - The primary key for the `tb_kost` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `tb_kost` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "tb_kamar" ADD COLUMN     "id_kost" INTEGER;

-- AlterTable
ALTER TABLE "tb_kost" DROP CONSTRAINT "tb_kost_pkey",
DROP COLUMN "id",
ADD COLUMN     "id_kost" SERIAL NOT NULL,
ADD CONSTRAINT "tb_kost_pkey" PRIMARY KEY ("id_kost");
