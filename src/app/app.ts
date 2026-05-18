import { Component, signal, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  encapsulation: ViewEncapsulation.None // <-- ESTO OBLIGA A ANGULAR A APLICAR EL GRID DINÁMICO
})
export class App {
  protected readonly title = signal('practica');
}