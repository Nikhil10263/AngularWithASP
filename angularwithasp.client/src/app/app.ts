import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Hello } from '../hello/hello';

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-root',
  imports: [Hello],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private readonly http = inject(HttpClient);

  protected readonly forecasts = signal<WeatherForecast[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);

  ngOnInit(): void {
    this.getForecasts();
  }

  protected getForecasts(): void {
    this.loading.set(true);
    this.error.set(null);
    this.http.get<WeatherForecast[]>('/weatherforecast').subscribe({
      next: (result) => {
        this.forecasts.set(result);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load data. Make sure the ASP.NET Core backend is running, then retry.');
        this.loading.set(false);
      },
    });
  }
}
