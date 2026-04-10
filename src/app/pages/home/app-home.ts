import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-home.html',
  styleUrl: './app-home.css'
})
export class HomeComponent { }
