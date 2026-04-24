import {
  Component,
  Input,
  OnInit,
  OnChanges,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy,
  SimpleChanges,
  signal,
  effect,
  Output,
  EventEmitter
} from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  standalone: true,
  template: `
    <div class="lifecycle-box">
      <h3>Lifecycle Demo Component</h3>
      <p>Input Value: <strong>{{ data }}</strong></p>
      <div class="content">
        <ng-content></ng-content>
      </div>
      <div class="w-full flex justify-center mt-8">
        <button (click)="counterDone()" 
          class="relative inline-flex items-center justify-center px-8 py-2.5 overflow-hidden font-medium text-white transition-all duration-300 bg-gradient-to-r from-orange-500 to-amber-500 rounded-lg shadow-lg hover:shadow-orange-500/50 hover:scale-[1.02] active:scale-95 group">
          <span class="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
          <span class="relative flex items-center gap-2">
            Done
            <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
            </svg>
          </span>
        </button>
      </div>
    </div>
  `,
  styles: [`
    .lifecycle-box {
      border: 2px solid #5f5af6;
      padding: 1rem;
      border-radius: 8px;
      background: #f8f9ff;
      margin-top: 1rem;
    }
    h3 { color: #5f5af6; margin-top: 0; }
    .content { border-top: 1px dashed #ccc; margin-top: 0.5rem; padding-top: 0.5rem; }
  `]
})
export class LifecycleComponent implements
  OnInit,
  OnChanges,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked,
  OnDestroy {

  @Input() data: string = '';
  @Output() dataDone = new EventEmitter<boolean>();

  counterDone (){
    this.dataDone.emit(true)
  }

  constructor() {
    console.log('%c[Constructor]: Komponen diinstansiasi', 'color: #888');
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('%c[ngOnChanges]: Input berubah', 'color: #e67e22', changes);
  }

  // ngOnInit: Tempat terbaik untuk inisialisasi awal (seperti API calls atau setup variabel).
  // Berjalan sekali setelah input property (@Input) pertama kali diisi.
  ngOnInit(): void {
    console.log('%c[ngOnInit]: Komponen diinisialisasi', 'color: #2ecc71');
  }

  // ngDoCheck: Digunakan untuk logika Change Detection kustom. 
  // Berjalan sangat sering (seiap ada event/perubahan), hati-hati dengan performa di sini.
  ngDoCheck(): void {
    console.log('%c[ngDoCheck]: Change detection berjalan', 'color: #3498db');
  }

  // ngAfterContentInit: Dipanggil setelah konten eksternal (ng-content) dimasukkan ke dalam view komponen.
  // Cocok untuk berinteraksi dengan @ContentChild atau @ContentChildren.
  ngAfterContentInit(): void {
    console.log('%c[ngAfterContentInit]: Konten (ng-content) dimasukkan', 'color: #9b59b6');
  }

  // ngAfterContentChecked: Dipanggil setiap kali Angular selesai memeriksa konten yang dimasukkan.
  ngAfterContentChecked(): void {
    console.log('%c[ngAfterContentChecked]: Konten diperiksa', 'color: #8e44ad');
  }

  // ngAfterViewInit: Dipanggil setelah template komponen (view) dan view anak selesai diinisialisasi.
  // Gunakan ini jika butuh akses langsung ke DOM atau menginisialisasi library pihak ketiga (seperti Chart.js).
  ngAfterViewInit(): void {
    console.log('%c[ngAfterViewInit]: View (template) sudah siap', 'color: #f1c40f');
  }

  // ngAfterViewChecked: Dipanggil setiap kali Angular selesai memeriksa apakah ada perubahan pada view komponen.
  ngAfterViewChecked(): void {
    console.log('%c[ngAfterViewChecked]: View diperiksa', 'color: #f39c12');
  }

  // ngOnDestroy: Dipanggil tepat sebelum komponen dihapus.
  // Tempat wajib untuk unsubscribe Observable atau membersihkan Timer untuk mencegah memory leak.
  ngOnDestroy(): void {
    console.log('%c[ngOnDestroy]: Komponen dihancurkan/unmount', 'color: #e74c3c');
  }
}
