/*
  Warnings:

  - Added the required column `nomor_kamar` to the `tb_kamar` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "tb_kamar" ADD COLUMN     "nomor_kamar" VARCHAR(20) NOT NULL;
