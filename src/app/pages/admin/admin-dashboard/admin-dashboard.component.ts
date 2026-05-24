import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="dashboard">
      <h2>📊 Tableau de bord Admin</h2>
      <p>Bienvenue, <strong>{{ authService.getUtilisateur() }}</strong> !</p>
      <div class="stats">
        <div class="stat-card">
          <span class="stat-num">5</span>
          <span class="stat-label">Produits</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">3</span>
          <span class="stat-label">Utilisateurs</span>
        </div>
        <div class="stat-card">
          <span class="stat-num">12</span>
          <span class="stat-label">Commandes</span>
        </div>
      </div>
      <button (click)="seDeconnecter()" class="btn-deconnexion">🔓 Se déconnecter</button>
    </div>
  `,
  styles: [`
    h2 { color: #1A1A2E; margin-bottom: 8px; }
    p { color: #555; margin-bottom: 24px; }
    .stats { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 24px; }
    .stat-card { background: white; border-radius: 10px; padding: 20px 28px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .stat-num { display: block; font-size: 2rem; font-weight: bold; color: #DD0031; }
    .stat-label { color: #888; font-size: 14px; }
    .btn-deconnexion { background: #e53935; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; font-weight: bold; }
    .btn-deconnexion:hover { background: #b71c1c; }
  `]
})
export class AdminDashboardComponent {
  constructor(public authService: AuthService, private router: Router) {}

  seDeconnecter(): void {
    this.authService.deconnecter();
    this.router.navigate(['/accueil']);
  }
}
