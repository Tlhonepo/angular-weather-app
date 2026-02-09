import {Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Weather } from './weather';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
 city = '';
  weather: any;

  constructor(private weatherService: Weather) {}

  getWeather() {
    this.weatherService.getWeather(this.city).subscribe((data) => {
      this.weather = data;
    });
  }
}
