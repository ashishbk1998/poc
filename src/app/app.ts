import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DygraphChart } from './dygraph-chart/dygraph-chart';

@Component({
  selector: 'app-root',
  imports: [DygraphChart,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('poc-dygraph');
}
