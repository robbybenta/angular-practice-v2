import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LifecycleComponent } from './lifecycle/lifecycle.component';
import { RealLifecycleDemoComponent } from './real-lifecycle-demo/real-lifecycle-demo.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LifecycleComponent, RealLifecycleDemoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-practice');

  // Lifecycle Demo State
  protected showDemo = signal(false);
  protected demoValue = signal('Data Awal');
  protected counter = signal(0);

  // Real Lifecycle Demo State
  protected showRealDemo = signal(false);
  protected currentUserId = signal('123');

  toggleDemo() {
    this.showDemo.update(v => !v);
  }

  updateValue() {
    this.counter.update(v => v + 1);
    this.demoValue.set(`Data ke-${this.counter()}`);
  }
  handleDone($event: any){
    console.log($event, 'data dari child')
    if($event===true){
      this.showDemo.update(v=>!v);
    }
  }

  toggleRealDemo() {
    this.showRealDemo.update(v => !v);
  }

  changeUser() {
    this.currentUserId.set(Math.floor(Math.random() * 1000).toString());
  }
}
// beda update dengan set