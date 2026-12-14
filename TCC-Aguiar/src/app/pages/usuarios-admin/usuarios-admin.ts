
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-usuarios-admin',
  standalone: true,
  imports: [CommonModule, Sidebar, FaixaInferior],
  templateUrl: './usuarios-admin.html',
  styleUrl: './usuarios-admin.scss',
})
export class UsuariosAdmin implements OnInit {

  usuarios: any[] = [];
  carregando = true;
  mensagemErro = '';

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarUsuarios();
  }

  carregarUsuarios(): void {
    this.userService.getAllUsers().subscribe({
      next: (resposta) => {
        this.usuarios = resposta.users;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar usuários:', erro);
        this.mensagemErro = 'Não foi possível carregar os usuários.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
