import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-health',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-health.html',
  styleUrl: './app-health.css'
})
export class HealthComponent { }
