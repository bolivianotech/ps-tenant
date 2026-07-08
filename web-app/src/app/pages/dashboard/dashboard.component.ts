import { Component, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ApiService } from '../../services/api.service';
import { Tenant } from '../../models/tenant';
import { Product, CartItem } from '../../models/product';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { ToolbarModule } from 'primeng/toolbar';
import { ChipModule } from 'primeng/chip';
import { DatePipe } from '@angular/common';

const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Coca Cola 600ml', price: 18, sku: 'COC600', stock: 50 },
  { id: 'p2', name: 'Sabritas Original 70g', price: 22, sku: 'SAB70', stock: 30 },
  { id: 'p3', name: 'Agua Ciel 1L', price: 15, sku: 'AGU1L', stock: 40 },
  { id: 'p4', name: 'Pan Bimbo Blanco', price: 45, sku: 'PANBB', stock: 15 },
  { id: 'p5', name: 'Leche Lala 1L', price: 28, sku: 'LEC1L', stock: 25 },
  { id: 'p6', name: 'Huevo San Juan 12pz', price: 38, sku: 'HUE12', stock: 20 },
  { id: 'p7', name: 'Arroz SOS 1kg', price: 24, sku: 'ARZ1K', stock: 35 },
  { id: 'p8', name: 'Frijoles La Sierra 900g', price: 32, sku: 'FRI900', stock: 28 },
  { id: 'p9', name: 'Aceite Nutrioli 1L', price: 42, sku: 'ACE1L', stock: 18 },
  { id: 'p10', name: 'Jabón Zote 200g', price: 16, sku: 'JAB200', stock: 45 },
];

@Component({
  selector: 'app-dashboard',
  imports: [
    FormsModule, ButtonModule, InputTextModule, CardModule, ChipModule, DatePipe,
  ],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private readonly auth = inject(AuthService);
  private readonly http = inject(HttpClient);
  private readonly api = inject(ApiService);

  readonly user = this.auth.user;
  readonly tenant = signal<Tenant | null>(null);
  readonly now = signal(new Date());

  search = signal('');
  cart = signal<CartItem[]>([]);
  customerName = signal('');

  private intervalId?: ReturnType<typeof setInterval>;

  constructor() {
    this.fetchTenant();
    this.intervalId = setInterval(() => this.now.set(new Date()), 10000);
  }

  private fetchTenant(): void {
    const tid = this.user()?.tenant_id;
    if (!tid) return;
    this.http.get<Tenant>(`${this.api.baseUrl}/tenants/${tid}`).subscribe({
      next: (t) => this.tenant.set(t),
    });
  }

  readonly filteredProducts = computed(() => {
    const q = this.search().toLowerCase();
    return MOCK_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
    );
  });

  readonly cartTotal = computed(() =>
    this.cart().reduce((sum, item) => sum + item.subtotal, 0)
  );

  readonly cartCount = computed(() =>
    this.cart().reduce((sum, item) => sum + item.quantity, 0)
  );

  addProduct(product: Product): void {
    const existing = this.cart().find(i => i.product.id === product.id);
    if (existing) {
      this.cart.update(items =>
        items.map(i =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1, subtotal: (i.quantity + 1) * i.product.price }
            : i
        )
      );
    } else {
      this.cart.update(items => [
        ...items,
        { product, quantity: 1, subtotal: product.price },
      ]);
    }
  }

  updateQuantity(item: CartItem, qty: number): void {
    if (qty < 1) {
      this.removeItem(item);
      return;
    }
    this.cart.update(items =>
      items.map(i =>
        i.product.id === item.product.id
          ? { ...i, quantity: qty, subtotal: qty * i.product.price }
          : i
      )
    );
  }

  removeItem(item: CartItem): void {
    this.cart.update(items => items.filter(i => i.product.id !== item.product.id));
  }

  checkout(): void {
    if (this.cart().length === 0) return;
    alert(`Venta completada\nTotal: $${this.cartTotal()}\nCliente: ${this.customerName() || 'Mostrador'}`);
    this.cart.set([]);
    this.customerName.set('');
  }

  logout(): void {
    clearInterval(this.intervalId);
    this.auth.logout();
  }
}
