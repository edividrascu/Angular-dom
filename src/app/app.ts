import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ToApper} from './components/to-apper/to-apper';

@Component({
  imports: [RouterOutlet, ToApper],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularDOMediVidrascu');
}
