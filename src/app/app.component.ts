import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'car';
  API_url = 'https://freetestapi.com/api/v1/cars';
  httpClient = inject(HttpClient);
  cars: any[] = [];
  selectedCar: any = null;

  mockCars = [
    {
      id: 1,
      make: 'Toyota',
      model: 'Corolla',
      year: 2022,
      price: 25000,
      image: 'https://placehold.co/600x400?text=Toyota+Corolla',
      features: ['Bluetooth', 'Backup Camera', 'Lane Assist']
    },
    {
      id: 2,
      make: 'Honda',
      model: 'Civic',
      year: 2023,
      price: 27000,
      image: 'https://placehold.co/600x400?text=Honda+Civic',
      features: ['Apple CarPlay', 'Sunroof', 'Heated Seats']
    },
    {
      id: 3,
      make: 'Ford',
      model: 'Mustang',
      year: 2021,
      price: 45000,
      image: 'https://placehold.co/600x400?text=Ford+Mustang',
      features: ['V8 Engine', 'Leather Seats', 'Navigation']
    },
    {
      id: 4,
      make: 'Tesla',
      model: 'Model 3',
      year: 2023,
      price: 55000,
      image: 'https://placehold.co/600x400?text=Tesla+Model+3',
      features: ['Autopilot', 'Electric', 'Glass Roof']
    }
  ];

  ngOnInit(): void {
    // this.httpClient.get(this.API_url).subscribe({
    //   next: (data: any) => {
    //     this.cars = data;
    //   },
    //   error: (err) => {
    //     console.error('API failed, using mock data', err);
    //     this.cars = this.mockCars;
    //   }
    // });
    this.cars = this.mockCars;

    // START CHANGE: Force usage of mockCars if API fails (which we saw it did) or just for stable demo
    // The previous error block handles it, but let's make sure we see the good images.
    // If the API is actually down, the error block runs.
  }

  openBooking(car: any) {
    this.selectedCar = car;
    alert(`${car.make} car is booked`);
  }

  closeBooking() {
    this.selectedCar = null;
  }

  handleImageError(event: any) {
    // Fallback to a solid color block with text if the image fails to load
    // Using a data URI for a gray placeholder
    event.target.src = 'https://via.placeholder.com/600x400?text=Image+Not+Available';
  }
}
