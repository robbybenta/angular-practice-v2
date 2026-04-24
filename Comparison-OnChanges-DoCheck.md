# Perbandingan: ngOnChanges vs ngDoCheck

Banyak pengembang Angular bingung membedakan antara `ngOnChanges` dan `ngDoCheck` karena keduanya sama-sama berkaitan dengan deteksi perubahan. Berikut adalah panduan lengkap perbandingannya.

---

## 1. ngOnChanges()
`ngOnChanges` adalah cara Angular memberi tahu komponen bahwa **input dari luar** telah berubah.

| Karakteristik | Penjelasan |
| :--- | :--- |
| **Fokus** | Hanya memantau property dengan dekorator `@Input()`. |
| **Pemicu** | Dipanggil saat nilai input berubah atau referensi objek/array diganti. |
| **Data** | Memberikan objek `SimpleChanges` (isi: nilai lama & nilai baru). |
| **Efisiensi** | Tinggi. Hanya berjalan jika ada perubahan nyata pada input. |

### Contoh Kasus
Anda punya input `@Input() harga: number`. Ketika parent mengganti harga dari 100 menjadi 200, `ngOnChanges` akan dipanggil dan memberi tahu Anda bahwa nilai lama adalah 100.

---

## 2. ngDoCheck()
`ngDoCheck` adalah mekanisme deteksi perubahan manual yang berjalan jauh lebih sering.

| Karakteristik | Penjelasan |
| :--- | :--- |
| **Fokus** | Memantau seluruh komponen, tidak terbatas pada `@Input()`. |
| **Pemicu** | Dipanggil pada **setiap** siklus *Change Detection* Angular (event klik, timer, HTTP, dll). |
| **Data** | Tidak memberikan informasi apa pun tentang apa yang berubah. |
| **Efisiensi** | Rendah. Bisa membebani performa jika memuat logika berat. |

### Contoh Kasus
Anda punya input `@Input() daftarBelanja: string[]`. Jika parent melakukan `daftarBelanja.push('Susu')`, Angular tidak menganggap referensi array berubah, sehingga `ngOnChanges` **tidak jalan**. Di sinilah Anda bisa menggunakan `ngDoCheck` untuk mengecek panjang array secara manual.

---

## 3. Perbedaan Utama (Analogi)

### **ngOnChanges (Si Kurir)**
Ibarat seorang kurir paket. Dia hanya akan mengetuk pintu rumah Anda (komponen) jika ada **paket baru (data @Input)** yang dikirim dari kantor pusat (parent). Jika tidak ada paket, dia tidak datang.

### **ngDoCheck (Si Satpam)**
Ibarat seorang satpam yang melakukan patroli keliling setiap 1 jam sekali. Dia akan mengetuk pintu Anda untuk memastikan semuanya aman, **tidak peduli** apakah ada paket baru atau tidak. Dia datang karena jadwal patroli (*Change Detection cycle*).

---

## 4. Tabel Ringkasan

| Perbedaan | ngOnChanges | ngDoCheck |
| :--- | :--- | :--- |
| **Input Terikat** | Wajib ada `@Input()`. | Bisa apa saja (state lokal pun bisa). |
| **Cara Cek** | *Reference Check* (Otomatis). | *Custom Check* (Manual). |
| **Kapan Dipanggil** | Sebelum `ngOnInit` & tiap input berubah. | Setelah `ngOnChanges` & `ngOnInit`. |
| **Risiko Performa** | Rendah. | Tinggi (jika logika di dalamnya berat). |

---

## 5. Kesimpulan: Kapan Harus Menggunakan?

- **Gunakan `ngOnChanges`** jika Anda ingin beraksi terhadap perubahan data yang dikirim oleh parent secara efisien.
- **Gunakan `ngDoCheck`** hanya jika Anda butuh mendeteksi perubahan "halus" yang gagal ditangkap Angular secara otomatis (seperti mutasi di dalam objek atau array yang dalam).

> [!WARNING]
> **Penting**: Hindari menggunakan `ngDoCheck` jika Anda bisa menyelesaikan masalah dengan `ngOnChanges` atau dengan menggunakan **Signals**, karena Signals jauh lebih efisien dalam mendeteksi perubahan.
