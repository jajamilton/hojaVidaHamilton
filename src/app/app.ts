import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Inicio } from "./inicio/inicio";
import { Experiencia } from "./experiencia/experiencia";
import { Habilidades } from "./habilidades/habilidades";
import { Certificaciones } from "./certificaciones/certificaciones";

@Component({
  selector: 'app-root',
  imports: [Inicio, Experiencia, Habilidades, Certificaciones],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Portafolio');
}
