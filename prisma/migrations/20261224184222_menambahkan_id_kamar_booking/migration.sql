/*
  Warnings:

  - The primary key for the `tb_kamar` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `id` on the `tb_kamar` table. All the data in the column will be lost.
  - Added the required column `id_kamar` to the `tb_booking` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "tb_booking" ADD COLUMN     "id_kamar" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "tb_kamar" DROP CONSTRAINT "tb_kamar_pkey",
DROP COLUMN "id",
ADD COLUMN     "id_kamar" SERIAL NOT NULL,
ADD CONSTRAINT "tb_kamar_pkey" PRIMARY KEY ("id_kamar");
