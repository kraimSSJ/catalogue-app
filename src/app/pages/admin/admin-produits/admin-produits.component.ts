import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ProduitService, Produit } from '../../../produit.service';

@Component({
  selector: 'app-admin-produits',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <div>
      <h2>📦 Gestion des Produits</h2>
      <table class="table">
        <thead>
          <tr><th>ID</th><th>Nom</th><th>Catégorie</th><th>Prix</th><th>Stock</th></tr>
        </thead>
        <tbody>
          @for (p of produits; track p.id) {
            <tr>
              <td>{{ p.id }}</td>
              <td>{{ p.nom }}</td>
              <td>{{ p.categorie }}</td>
              <td>{{ p.prix | currency:'MAD':'code':'1.0-0' }}</td>
              <td>
                @if (p.enStock) { <span class="badge badge-ok">✅ En stock</span> }
                @else { <span class="badge badge-ko">❌ Rupture</span> }
              </td>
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
    .badge-ok { background: #e8f5e9; color: #2e7d32; }
    .badge-ko { background: #ffebee; color: #c62828; }
  `]
})
export class AdminProduitsComponent implements OnInit {
  produits: Produit[] = [];
  constructor(private produitService: ProduitService) {}
  ngOnInit(): void { this.produits = this.produitService.getAll(); }
}
