import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
/**
 * Service for fetching current weather data from OpenWeather.
 */
export class Weather {
  // TODO: Move the API key to an environment variable or config file.
  private apiKey = '25dcb1f95a67a7450b6d446e2096552a';
  // Base endpoint for current weather data.
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

  constructor(private http: HttpClient) {}
  
  /**
   * Fetches current weather for the given city name.
   */
  getWeather(city: string): Observable<any> {
    // Build the request URL with query parameters for city, key, and units.
    const url = `${this.apiUrl}?q=${city}&appid=${this.apiKey}&units=metric`;
    return this.http.get(url);
  }
}
