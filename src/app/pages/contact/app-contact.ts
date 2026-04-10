import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './app-contact.html',
  styleUrl: './app-contact.css'
})
export class ContactComponent { }
