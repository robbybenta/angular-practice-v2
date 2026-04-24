# Panduan Penggunaan Angular Lifecycle Hooks di Real Project

Di dalam pengembangan aplikasi skala besar (*real project*), memahami kapan harus menggunakan setiap *lifecycle hook* sangat penting agar performa tetap baik dan terhindar dari *memory leaks* (kebocoran memori). Berikut adalah contoh kasus (*use case*) nyata untuk masing-masing hook:

## 1. `ngOnChanges()`
*Hook* ini dijalankan setiap kali ada perubahan pada properti yang diikat (bound) menggunakan `@Input()`.
*   **Kasus Penggunaan Nyata:**
    *   **Filter Data Berjenjang:** Saat komponen anak (`ChildComponent`) menerima `@Input() idKategori` dari komponen induk. Setiap kali `idKategori` berubah, komponen anak menggunakan `ngOnChanges` untuk membuat pemanggilan API (HTTP Request) guna mengambil daftar produk yang sesuai dengan kategori baru tersebut.
    *   **Validasi atau Perhitungan Ulang:** Ketika data yang dikirim dari induk berubah (misalnya nilai harga awal dan diskon), kita dapat menggunakan *hook* ini untuk menghitung ulang "harga akhir" (*final price*) di dalam komponen anak.

## 2. `ngOnInit()`
*Hook* yang berjalan **sekali** setelah *data-bound properties* pertama kali diinisialisasi. Ini adalah tempat standar untuk setup awal komponen.
*   **Kasus Penggunaan Nyata:**
    *   **Mengambil Data dari API:** Memanggil *service* untuk melakukan GET data dari *backend REST API* saat halaman komponen pertama kali dimuat (seperti mengambil detail *user* atau daftar produk).
    *   **Inisialisasi Form:** Membuat struktur dari *Reactive Forms* (`FormGroup`, `FormControl`) sebelum dihubungkan dengan template HTML.
    *   **Mendaftar ke *State Management* (NgRx/RxJS):** Melakukan `.subscribe()` awal ke sebuah *Observable* atau data store.

## 3. `ngDoCheck()`
*Hook* yang dipanggil selama setiap siklus *change detection* Angular. Digunakan apabila kita butuh cara mendeteksi perubahan **secara manual** yang tidak mampu ditangkap oleh Angular.
*   **Kasus Penggunaan Nyata:**
    *   **Mendeteksi mutasi pada fitur yang kompleks:** Secara default, `ngOnChanges` tidak mendeteksi mutasi dari objek/array (seperti jika kita hanya menambah `.push()` ke dalam array `@Input()` dari parent tanpa memutus referensinya). `ngDoCheck` bisa dipakai untuk mengecek apakah panjang array berubah atau properti spesifik dalam objek tersebut bermutasi. *(Peringatan: Gunakan dengan sangat hati-hati karena berdampak pada performa)*.

## 4. `ngAfterContentInit()`
*Hook* yang dipanggil setelah Angular memproyeksikan elemen luar ke dalam komponen lewat `<ng-content>`.
*   **Kasus Penggunaan Nyata:**
    *   **Membuat Komponen Tab/Accordion Dinamis:** Ketika kita membuat sebuah UI Library (*Accordion* atau *Tabs*), kita mendapatkan konten tab dari user lewat `ng-content` melalui `@ContentChildren()`. Di hook ini kita membaca berapa jumlah tab yang didaftarkan oleh *user* dan menyetel tab mana yang pertama kali "Aktif" (Active Tab).

## 5. `ngAfterContentChecked()`
Mirip seperti `ngAfterContentInit`, tetapi dipanggil setiap kali ada pengecekan perubahan pada *projected content*.
*   **Kasus Penggunaan Nyata:**
    *   **Sinkronisasi State dari Konten Anak:** Jarang digunakan, tetapi bermanfaat jika Anda memiliki komponen "Daftar Centang" (Checklist) induk, dan ingin terus memastikan/mengevaluasi status dari semua kotak centang (komponen anak yang di-injeksi via ng-content) **setelah** ada perubahan klik.

## 6. `ngAfterViewInit()`
Berjalan setelah *View* dari komponen (DOM pada HTML-nya) dan seluruh komponen di dalamnya selesai di-render.
*   **Kasus Penggunaan Nyata:**
    *   **Integrasi dengan Library Eksternal (Non-Angular):** Menginisialisasi *library* Javascript seperti **Chart.js**, **Google Maps API**, **D3.js**, atau **Swiper/Slick Carousel**. *Library-library* ini biasanya mencari `<canvas>` atau `<div>` menggunakan id atau `@ViewChild()`. Jika Anda memanggilnya di `ngOnInit`, DOM-nya belum ada dan akan menghasilkan *error*. Pemanggilan wajib ditaruh di sini.
    *   **Fokus Otomatis (*Auto-Focus*):** Memberikan fokus (`.focus()`) menggunakan native Element ke sebuah kotak input setelah modal *dialog* muncul sepenuhnya di layar.

## 7. `ngAfterViewChecked()`
Berjalan setelah Angular mengecek *View* dan *Child Views*.
*   **Kasus Penggunaan Nyata:**
    *   **Manipulasi DOM Ekstra (Sangat Jarang):** Mengatur posisi *scroll* ke paling bawah secara otomatis (seperti pada aplikasi *Chatting*) setiap kali ada *bubble chat* (data obrolan baru) yang dirender ke tampilan. 
    *   *(Peringatan: Punya risiko tinggi terhadap infinite loop jika kita memodifikasi properti komponen yang tampil di view lagi).*

## 8. `ngOnDestroy()`
*Hook* paling sakral sebelum komponen dibongkar (dihancurkan) oleh Angular dari layar.
*   **Kasus Penggunaan Nyata:**
    *   **Mencegah *Memory Leaks*:** Melakukan *Unsubscribe* (`.unsubscribe()`) terhadap semua servis *Observable* RxJS atau NgRx, agar prosesnya berhenti me-listen ketika kita sudah pindah halaman. Jika ini tidak dilakukan, RAM aplikasi Anda akan terus menumpuk (bocor).
    *   **Menghapus Listener Manual:** Menghapus (*Remove*) semua *event listener* `window` atau `document` yang dibuat secara manual (seperti deteksi user scroll atau *resize*).
    *   **Mematikan Interval Waktu:** Mengeksekusi `clearInterval` atau `clearTimeout` yang sebelumnya dibuat di komponen.
    *   **Menghancurkan Instance Eksternal:** Menghapus instance *Chart.js* atau Google Maps yang tidak mendukung manajemen sampah otomatis, membebaskannya dari memori peramban (*browser*).
