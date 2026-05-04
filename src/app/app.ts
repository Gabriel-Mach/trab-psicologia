import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Principal } from "./principal/principal";
import { Cabecalho } from './cabecalho/cabecalho';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Principal, Cabecalho],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('proj-psico');
}
