import { Component, inject, OnInit } from '@angular/core';
import { User } from '../../models/user';
import { Tenant } from '../../models/tenant';
import { TenantService } from '../../services/tenant.service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly tenantService = inject(TenantService);
  user: User | null = null;
  tenant: Tenant | null = null;

  ngOnInit(): void {
    const stored = localStorage.getItem('auth_user');
    if (stored) {
      this.user = JSON.parse(stored);
    }
    console.log(this.user);

    this.tenantService.getTenant(this.user?.tenant_id).subscribe({
      next: (res) => (this.tenant = res),
    });
  }
}
