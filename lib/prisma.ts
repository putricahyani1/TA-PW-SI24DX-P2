
 // Mengimpor konfigurasi dari file .env
import "dotenv/config";
 
// Mengimpor adapter untuk menghubungkan Prisma dengan PostgreSQL
import { PrismaPg } from "@prisma/adapter-pg";

// Mengimpor Prisma Client yang sudah di-generate
import { PrismaClient } from "../generated/prisma/client";

// Mengambil alamat koneksi database dari file .env
const connectionString = `${process.env.DATABASE_URL}`;

// Membuat adapter PostgreSQL menggunakan alamat koneksi database
const adapter = new PrismaPg({ connectionString });

// Membuat objek Prisma Client dengan adapter PostgreSQL
const prisma = new PrismaClient({ adapter });

// Mengekspor prisma agar dapat digunakan pada file lain
export { prisma };
