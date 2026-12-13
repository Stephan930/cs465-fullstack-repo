import { Component } from '@angular/core';
import { TripListingComponent } from './trip-listing/trip-listing';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [CommonModule, RouterOutlet, TripListingComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  standalone: true
})
export class App {
  title = 'Travlr Getaways Admin!';
}
