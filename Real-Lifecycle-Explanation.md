# Penjelasan Alur Parent-Child: Real Lifecycle Demo

Dokumen ini menjelaskan bagaimana data mengalir dari **Parent** (`App`) ke **Child** (`RealLifecycleDemoComponent`) serta bagaimana *lifecycle hooks* bekerja di dalam proses tersebut.

---

## 1. Parent Side: `App` Component (`app.ts` & `app.html`)

Parent berperan sebagai "sumber kebenaran" (*source of truth*) dan pengendali siklus hidup komponen anak.

### State Management (Signals)
Parent menggunakan Angular Signals untuk mengelola data yang akan dikirim ke Child:
- `showRealDemo = signal(false)`: Mengontrol apakah komponen Child ada di DOM atau tidak (Mounting/Unmounting).
- `currentUserId = signal('123')`: Data yang akan dikirim ke Child sebagai Input.

### Template Logic
```html
@if (showRealDemo()) {
  <app-real-lifecycle-demo [userId]="currentUserId()"></app-real-lifecycle-demo>
}
```
- Ketika `showRealDemo()` bernilai `true`, Angular memulai proses **Mounting**.
- Properti `[userId]` menghubungkan signal parent ke input child.

---

## 2. Child Side: `RealLifecycleDemoComponent`

Child menerima data dan mengelola logika internalnya sendiri menggunakan kombinasi *Lifecycle Hooks* dan *Signals*.

### Data Inbound
- `@Input() userId`: Menerima nilai string dari parent.
- **`ngOnChanges`**: Hook pertama yang menangkap saat `userId` dikirim atau berubah nilai. Di sini kita memicu `fetchDataSimulasi()` jika ID berubah.

### Internal State (Signals)
Child menggunakan signals untuk reaktivitas lokal:
- `userData = signal<any>(null)`
- `loading = signal<boolean>(false)`
- `secondsElapsed = signal<number>(0)`

---

## 3. Urutan Kejadian (Siklus Hidup)

Apabila Anda menekan tombol di UI, berikut adalah urutan yang terjadi di balik layar:

### Fase A: Saat "Mount Real Demo" Diklik
1.  **`constructor()`**: Instance Child dibuat di memori.
2.  **`ngOnChanges()`**: Input `userId` pertama kali diterima ('123').
3.  **`ngOnInit()`**: 
    - Memanggil `fetchDataSimulasi()`.
    - Menyalakan `setInterval` dan menyimpannya ke signal `timerInterval`.
4.  **`ngDoCheck()`**: Angular mengecek apakah ada perubahan awal.
5.  **`ngAfterViewInit()`**: Tampilan (HTML) sudah siap di browser.

### Fase B: Saat "Change User ID" Diklik
1.  Parent mengubah signal `currentUserId()`.
2.  **`ngOnChanges()`**: Child mendeteksi input baru.
3.  **`fetchDataSimulasi()`**: Signal `loading` diset ke `true`, lalu 2 detik kemudian `userData` diupdate.
4.  **`ngDoCheck()` & `ngAfterViewChecked()`**: Dipanggil berulang kali untuk memastikan UI sinkron dengan data baru.

### Fase C: Saat "Unmount Real Demo" Diklik
1.  Parent mengubah `showRealDemo()` menjadi `false`.
2.  **`ngOnDestroy()`**:
    - **PENTING**: Memanggil `clearInterval(this.timerInterval())`.
    - Tanpa ini, timer akan terus berjalan di background meskipun komponen sudah hilang, menyebabkan kebocoran memori (*memory leak*).

---

## 4. Keuntungan Menggunakan Signals di Sini

1.  **Tanpa `ChangeDetectorRef`**: Kita tidak perlu lagi memanggil `detectChanges()` secara manual di dalam `setTimeout` atau `setInterval`. Angular Signals sangat pintar; begitu `.set()` atau `.update()` dipanggil, bagian HTML yang bersangkutan langsung tahu dan memperbarui diri.
2.  **Tipe Data Aman**: Dengan `signal<number>(0)`, TypeScript akan protes jika kita mencoba mengisi data yang bukan angka, mencegah bug di masa depan.
3.  **Efisiensi**: Reaktivitas hanya terjadi pada elemen yang menggunakan signal tersebut, bukan seluruh halaman.

---

> [!TIP]
> **Best Practice**: Selalu gunakan `ngOnDestroy` untuk membersihkan langganan data (Subscriptions) atau timer (Interval) agar aplikasi tetap ringan dan cepat.
