import { Component } from '@angular/core';

@Component({
  selector: 'app-error-demo',
  standalone: true,          // 👈 ESTO ES CLAVE
  imports: [],
  templateUrl: './error-demo.component.html',
  styleUrls: ['./error-demo.component.css'],
})
export class ErrorDemo { }
