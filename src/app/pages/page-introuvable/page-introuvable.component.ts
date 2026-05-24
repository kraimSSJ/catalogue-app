import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-introuvable',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <h1>404</h1>
      <h2>Page introuvable</h2>
      <p>L'URL demandée n'existe pas.</p>
      <a routerLink="/accueil" class="btn">🏠 Retour à l'accueil</a>
    </div>
  `,
  styles: [`
    .not-found { text-align: center; padding: 80px 20px; }
    h1 { font-size: 8rem; color: #DD0031; margin: 0; line-height: 1; }
    h2 { font-size: 2rem; color: #1A1A2E; margin-bottom: 12px; }
    p { color: #666; margin-bottom: 32px; }
    .btn { display: inline-block; background: #DD0031; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; }
    .btn:hover { background: #b0002a; }
  `]
})
export class PageIntrouvableComponent {}
