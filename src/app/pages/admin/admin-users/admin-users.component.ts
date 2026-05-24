import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  template: `
    <div>
      <h2>Gestion des Utilisateurs</h2>
      <table class="table">
        <thead>
          <tr><th>ID</th><th>Nom</th><th>Email</th><th>Rôle</th></tr>
        </thead>
        <tbody>
          @for (u of utilisateurs; track u.id) {
            <tr>
              <td>{{ u.id }}</td>
              <td>{{ u.nom }}</td>
              <td>{{ u.email }}</td>
              <td><span [class]="'badge badge-'+u.role">{{ u.role }}</span></td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    h2 { color: #1A1A2E; margin-bottom: 20px; }
    .table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.07); }
    th { background: #1A1A2E; color: white; padding: 12px 16px; text-align: left; }
    td { padding: 12px 16px; border-bottom: 1px solid #f0f0f0; }
    tr:last-child td { border-bottom: none; }
    .badge { padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: bold; }
    .badge-admin { background: #ffebee; color: #c62828; }
    .badge-user { background: #e8f5e9; color: #2e7d32; }
  `]
})
export class AdminUsersComponent {
  utilisateurs = [
    { id: 1, nom: 'Alice Dupont', email: 'alice@example.com', role: 'admin' },
    { id: 2, nom: 'Bob Martin', email: 'bob@example.com', role: 'user' },
    { id: 3, nom: 'Claire Leroy', email: 'claire@example.com', role: 'user' },
  ];
}
