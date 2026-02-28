import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../service/api.service';
import { Pokemon } from '../models/pokemon.model';

interface PokemonListItem {
  name: string;
  url: string;
}

@Component({
  selector: 'app-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './component.component.html',
  styleUrl: './component.component.css'
})
export class ComponentComponent implements OnInit {
  allPokemonList: PokemonListItem[] = [];
  pokemonDetails: { [key: string]: Pokemon } = {};
  loading: boolean = false;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadPokemonList();
  }

  loadPokemonList(): void {
    this.loading = true;
    // request only the first 20 Pokémon (page one)
    this.apiService.getPokemonList(20, 0).subscribe({
      next: (data) => {
        this.allPokemonList = data.results;
        // fetch details for each item immediately
        this.allPokemonList.forEach(poke => {
          this.apiService.getPokemon(poke.name).subscribe({
            next: (detail) => {
              this.pokemonDetails[poke.name] = detail;
            },
            error: (err) => {
              console.error(`Failed to load ${poke.name}:`, err);
            }
          });
        });
        this.loading = false;
      },
      error: (err) => {
        this.error = `Failed to load Pokemon list: ${err.message}`;
        this.loading = false;
      }
    });
  }
}
