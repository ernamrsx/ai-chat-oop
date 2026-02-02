# AI Chat App

Deskripsi Proyek

Aplikasi ini merupakan simulasi aplikasi chat berbasis AI yang dibangun menggunakan JavaScript (ES6+) dan menerapkan konsep Pemrograman Berorientasi Objek (OOP).
Aplikasi dirancang agar tidak bergantung pada satu penyedia AI tertentu, sehingga AI Provider dapat diganti dengan mudah (misalnya Google Gemini atau OpenAI).

Proyek ini dibuat untuk memenuhi tugas UAS mata kuliah Pemrograman Berorientasi Objek.

🛠️ Teknologi yang Digunakan

JavaScript (ES6+)

Node.js

Konsep OOP

Asynchronous Programming (async/await)

Module System (import/export)


📚 Penjelasan Class & Relasi
1️⃣ AIProvider (Abstract Class)

Berfungsi sebagai class induk yang menyediakan kontrak method generateResponse().
Class ini tidak digunakan secara langsung, tetapi diwariskan oleh AI Provider lainnya.

Konsep OOP:

Abstraction

Encapsulation

2️⃣ GeminiAI / OpenAIProvider

Merupakan turunan dari AIProvider yang mengimplementasikan method generateResponse() sesuai dengan API AI yang digunakan.

Konsep OOP:

Inheritance

Polymorphism

3️⃣ ChatService

Berfungsi mengelola proses pengiriman pesan ke AI.
Class ini tidak bergantung pada AI tertentu, melainkan menerima AI Provider melalui constructor.

Konsep OOP:

Dependency Injection

Loose Coupling

4️⃣ User

Merepresentasikan pengguna aplikasi dan menyimpan:

Nama pengguna

Riwayat percakapan (chat history)

Konsep OOP:

Encapsulation

🔄 Alur Program

Program dimulai dari index.js

Sistem membuat objek AI Provider (misalnya GeminiAI)

AI Provider disuntikkan ke dalam ChatService

User mengirim pesan

ChatService meneruskan pesan ke AI

Respon AI disimpan ke dalam riwayat user

Hasil ditampilkan ke terminal


🔁 Cara Mengganti AI Provider

Untuk mengganti AI Provider, cukup ubah kode di index.js:

import OpenAIProvider from './providers/OpenAIProvider.js';

const ai = new OpenAIProvider("API_KEY");


Tanpa perlu mengubah ChatService atau User.