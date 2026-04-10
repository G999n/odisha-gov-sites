import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-about.html',
  styleUrl: './app-about.css'
})
export class AboutComponent { }
