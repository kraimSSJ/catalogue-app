import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="accueil">
      <h1>🏠 Bienvenue sur CatalogueApp !</h1>
      <p>Application Angular — Séance 4 : Routage & Navigation</p>
      <div class="cards">
        <div class="card">
          <h3>📦 Catalogue Produits</h3>
          <p>Parcourez notre catalogue de produits informatiques.</p>
          <a routerLink="/produits" class="btn">Voir les produits</a>
        </div>
        <div class="card">
          <h3>✉️ Nous contacter</h3>
          <p>Une question ? Envoyez-nous un message.</p>
          <a routerLink="/contact" class="btn">Contacter</a>
        </div>
        <div class="card">
          <h3>⚙️ Administration</h3>
          <p>Accès réservé aux administrateurs connectés.</p>
          <a routerLink="/admin" class="btn">Espace Admin</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .accueil { text-align: center; padding: 40px 0; }
    h1 { font-size: 2.5rem; color: #1A1A2E; margin-bottom: 8px; }
    p { color: #666; margin-bottom: 32px; }
    .cards { display: flex; gap: 24px; justify-content: center; flex-wrap: wrap; }
    .card { background: white; border: 1px solid #e0e0e0; border-radius: 12px; padding: 24px; width: 220px; box-shadow: 0 2px 8px rgba(0,0,0,0.07); }
    .card h3 { margin-bottom: 8px; color: #1A1A2E; }
    .card p { font-size: 14px; color: #555; margin-bottom: 16px; }
    .btn { display: inline-block; background: #DD0031; color: white; padding: 8px 16px; border-radius: 6px; text-decoration: none; font-weight: bold; }
    .btn:hover { background: #b0002a; }
  `]
})
export class AccueilComponent {}
