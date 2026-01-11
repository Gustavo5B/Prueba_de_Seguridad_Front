import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-validation-demo',
  standalone: true,
  imports: [FormsModule], // 👈 AQUÍ
  templateUrl: './validation-demo.component.html',
})
export class ValidationDemoComponent {
  username = '';
  result = '';

  submitInsecure() {
    this.result = `Hola ${this.username}`;
  }
}
