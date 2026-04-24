# Panduan Pemula: Memahami Jantung Angular 🅰️

Selamat! Anda baru saja mempelajari tiga konsep fundamental yang merupakan "jantung" dari kerangka kerja Angular: **Lifecycle Hooks** (Siklus Hidup), **Distribusi Data (Input/Output)**, dan **Signals**.

Dokumen ini adalah ringkasan dari semua yang telah kita bahas, disusun khusus agar mudah dipahami oleh pemula.

---

## 1. Lifecycle Hooks (Siklus Hidup Komponen 🌱)

Bayangkan sebuah komponen Angular itu seperti **siklus hidup seorang manusia** atau **sebuah tanaman**. Ia lahir, tumbuh, bereaksi terhadap lingkungan, dan pada akhirnya mati (hilang dari layar). Angular memberikan kita *hooks* (kaitan) agar kita bisa menyisipkan aksi di setiap fase kehidupannya.

| Lifecycle Hook | Kapan Terjadi? | Analogi Sederhana | Kegunaan Utama (Teknikal) |
| :--- | :--- | :--- | :--- |
| `constructor` | Saat komponen baru saja "dilahirkan". | Bayi baru lahir. | Menyiapkan kerangka dasar, *inject* data (Dependency Injection). Jangan taruh logika berat di sini. |
| `ngOnChanges` | Saat data dari luar (`@Input`) masuk atau berubah. | Saat menerima kado/paket baru. Menganalisis isinya lama vs baru. | Bereaksi jika ada properti yang dikirim dari `Parent` berubah. Terdapat `currentValue` dan `previousValue`. |
| `ngOnInit` | Tepat setelah komponen selesai dibuat dan menerima data pertama. | Anak masuk hari pertama sekolah, mulai belajar (mulai aksi). | Tempat terbaik untuk memanggil API (ambil data server) dan inisialisasi variabel awal. |
| `ngDoCheck` | Setiap saat ada deteksi perubahan di seluruh aplikasi. | Satpam keliling berpatroli setiap 5 menit. | Membuat logika deteksi perubahan buatan sendiri (jarang dipakai karena bisa bikin lemot). |
| `ngAfterViewInit` | Saat tampilan UI (Template HTML) sudah 100% jadi. | Pembangunan rumah selesai, saatnya pasang perabotan (DOM). | Memanipulasi tag HTML secara langsung, inisialisasi peta interaktif atau grafik (*chart*). |
| `ngOnDestroy` | Tepat sebelum komponen dihapus dari layar. | Membersihkan kamar sebelum pindah rumah. | Menghapus *Timer*, *Interval*, atau *Subscribe* API agar tidak terjadi memori bocor (*Memory Leak*). |

---

## 2. Komunikasi Antar Komponen (Parent & Child 👨‍👧)

Aplikasi Angular dibangun dari potongan-potongan komponen. Komponen besar (Parent) membungkus komponen kecil (Child). Mereka butuh cara untuk ngobrol.

### A. Alur Ke Bawah: Parent ➔ Child (Menggunakan `@Input`)
*   **Analogi:** Orang tua mengulurkan "Uang Saku" ke tangan anaknya. Sang anak hanya perlu membuka tangan dan menerimanya.
*   **Cara Pakai:**
    1.  **Parent** membungkus dan mengirim: `<app-anak [uangSaku]="dataDariBapak">`
    2.  **Child** menyiapkan tangan penerima: `@Input() uangSaku: number;`

### B. Alur Ke Atas: Child ➔ Parent (Menggunakan `@Output`)
*   **Analogi:** Anak membunyikan "Bel Kamar" untuk memanggil bapaknya. Bapaknya yang di luar kamar mendengar bel itu lalu mengambil tindakan. Sang anak menekan tombol tanpa menjangkau tangan memegang orang tuanya langsung.
*   **Cara Pakai:**
    1.  **Child** menyiapkan bel dan memencetnya: `@Output() belBerbunyi = new EventEmitter<string>();` ➔ `this.belBerbunyi.emit('Pa, aku lapar!')`
    2.  **Parent** memasang telinga di pintu kamar anak: `<app-anak (belBerbunyi)="bapakBertindak($event)">`

### Diagram Alur Data (Data Flow)

```mermaid
sequenceDiagram
    participant P as Parent Component
    participant C as Child Component

    Note over P: Punya data: "Uang Jajan: Rp 10.000"
    P->>C: Mengirim (@Input) [uangSaku]="uangJajan"
    Note over C: Menerima uang, lalu jajan.
    
    Note over C: Uang habis, anak pencet bel!
    C-->>P: Mengirim (@Output) (belUangHabis) .emit(true)
    Note over P: Mendengar bel.
    Note over P: Parent bereaksi: Tambah Uang / Tutup Pintu.
```

---

## 3. Signal di Angular Modern 🚦

Di file `app.ts`, kita menggunakan fitur terbaru Angular bernama **Signals**. Ini cara baru (dan jauh lebih cepat) untuk mengelola data yang berubah-ubah di layar.

Bayangkan Signal itu seperti **lampu lalu lintas pintar**. Kalau warnanya ganti, dia langsung lapor hanya ke orang yang ngeliatin lampu itu, tanpa harus teriak ke satu kota ("Change Detection").

Dua cara mengubah nilai Signal:

### 1. `.set()`
*   **Arti:** Ganti paksa nilai lama dengan nilai baru.
*   **Analogi:** Membuang mainan lama, langsung kasih mainan baru yang gres.
*   **Code:** `this.demoValue.set('Data Baru Total')`

### 2. `.update()`
*   **Arti:** Memodifikasi nilai baru berdasarkan nilai sebelumnya.
*   **Analogi:** Mengambil mainan lama, menempelkan stiker di atasnya, lalu menaruhnya lagi.
*   **Code:** `this.counter.update(nilaiLama => nilaiLama + 1)`

---

> [!TIP]
> **Kunci Belajar Angular:** 
> 1. Kalau datanya *turun*, gunakan `[propertyBinding]` (Input).
> 2. Kalau ada aksi yang *naik*, gunakan `(eventBinding)` (Output).
> 3. Sebisa mungkin gunakan properti ketimbang fungsi langsung di dalam HTML (kecuali Signal) untuk performa yang gahar.
