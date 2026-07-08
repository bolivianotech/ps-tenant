import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputPasswordModule } from 'primeng/inputpassword';
import { Eye } from '@primeicons/angular/eye';
import { EyeSlash } from '@primeicons/angular/eye-slash';
import { ButtonModule } from 'primeng/button';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [IconFieldModule, InputIconModule, InputPasswordModule, FormsModule, Eye, EyeSlash, ButtonModule],
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  email = signal('');
  password = signal('');
  mask: boolean = true;

  login(){
    this.auth.login(this.email(),this.password()).subscribe({
      next: (res) =>{
        this.auth.setSession(res);
        this.router.navigate(['/dashboard']);
      }
    });
  }
}
