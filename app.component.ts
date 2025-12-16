import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgIf, NgFor } from '@angular/common';

type Pet = {
  id: number | string;
  name: string;
  species: string;
  age: string;
  description: string;
  image_url: string;
  status: string;
};

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgIf, NgFor],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  pets: Pet[] = [];
  loading = true;
  error = '';

  // IMPORTANT: no http://localhost here. Proxy will handle it.
 private apiUrl = '/petadoption/api/pets_list.php';
 
  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loading = true;
    this.error = '';

    this.http.get<Pet[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.pets = Array.isArray(data) ? data : [];
        this.loading = false;
        if (this.pets.length === 0) this.error = 'API returned 0 pets.';
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.error =
          'API request failed. Confirm XAMPP Apache is ON and /petadoption/api/pets_list.php works.';
      },
    });
  }
}