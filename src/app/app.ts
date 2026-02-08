import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomePage } from './home-page/home-page'
import { UnderConstructionPage } from './under-construction-page/under-construction-page'

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    UnderConstructionPage,
    HomePage
    ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('catbit');
}
