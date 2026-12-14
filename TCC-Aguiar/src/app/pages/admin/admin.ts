
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule, Sidebar, FaixaInferior],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class Admin {

  username = '';
  password = '';
  mensagemErro = '';
  carregando = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  entrar(): void {
    this.mensagemErro = '';

    if (!this.username.trim() || !this.password) {
      this.mensagemErro = 'Preencha o nome de usuário e a senha.';
      return;
    }

    this.carregando = true;

    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        this.carregando = false;

        if (response.user.role !== 'admin') {
          this.mensagemErro = 'Esta conta não possui permissão de administrador.';
          return;
        }

        localStorage.setItem('token', response.token);

        this.router.navigate(['/admin-opcoes']);
      },

      error: (error) => {
        this.carregando = false;

        this.mensagemErro =
          error.error?.message || 'Não foi possível realizar a autenticação.';
      }
    });
  }
}
