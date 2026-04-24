import {
  Component,
  Input,
  OnInit,
  OnChanges,
  DoCheck,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy,
  SimpleChanges,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-real-lifecycle-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './real-lifecycle-demo.component.html',
  styleUrls: ['./real-lifecycle-demo.component.css']
})
export class RealLifecycleDemoComponent
  implements OnInit, OnChanges, DoCheck, AfterViewInit, AfterViewChecked, OnDestroy
{
  @Input() userId: string | null = null;
  
  userData = signal<any>(null);
  loading = signal<boolean>(false);
  timerInterval = signal<any>(null);
  secondsElapsed = signal<number>(0);

  constructor() {
    console.log('%c[1. Constructor]: Komponen dibuat', 'color: #3498db; font-weight: bold;');
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('%c[2. ngOnChanges]: Input berubah!', 'color: #9b59b6; font-weight: bold;', changes);
    // Real Case: Ketika ID dari URL beralih (misal dari /user/1 ke /user/2), kita panggil API lagi.
    if (changes['userId'] && !changes['userId'].isFirstChange()) {
      console.log('==> [Action] Fetch data ulang karena userId berubah dari parent.');
      this.fetchDataSimulasi();
    }
  }

  ngOnInit(): void {
    console.log('%c[3. ngOnInit]: Komponen siap', 'color: #2ecc71; font-weight: bold;');
    // Real Case: Tempat terbaik melakukan pemanggilan API awal.
    this.fetchDataSimulasi();

    // Gunakan .set() untuk mengisi signal, dan .update() untuk menambah nilai
    this.timerInterval.set(setInterval(() => {
      this.secondsElapsed.update(s => s + 5);
    }, 5000));
  }

  ngDoCheck(): void {
    console.log('%c[4. ngDoCheck]: Change detection Angular berjalan', 'color: #e67e22;');
  }

  ngAfterViewInit(): void {
    console.log('%c[5. ngAfterViewInit]: HTML/View komponen selesai di-render', 'color: #e74c3c;');
    // Real Case: Menginisialisasi library canvas (Chart.js), Set Focus pada elemen HTML tertentu
  }

  ngAfterViewChecked(): void {
    console.log('%c[6. ngAfterViewChecked]: View diperiksa ulang setelah perubahan', 'color: #c0392b;');
  }

  ngOnDestroy(): void {
    console.log('%c[7. ngOnDestroy]: Komponen akan dihancurkan!', 'color: red; font-size: 16px; font-weight: bold');
    // Real Case: Hentikan timer dan memory leak yang jalan di background
    // Panggil signal dengan kurung () untuk mendapatkan ID-nya
    if (this.timerInterval()) {
      clearInterval(this.timerInterval());
      console.log('==> [Action] Interval dimatikan, RAM aman!');
    }
  }

  fetchDataSimulasi() {
    this.loading.set(true);
    setTimeout(() => {
      this.userData.set({ id: this.userId, name: 'User ' + this.userId, role: 'Admin' });
     this.loading.set(false);
    }, 2000); // Simulasi delay API 2 detik
  }
}
