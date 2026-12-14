
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { UserService } from '../../services/user.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-excluir-usuarios',
  standalone: true,
  imports: [Sidebar, FaixaInferior, RouterLink],
  templateUrl: './excluir-usuarios.html',
  styleUrl: './excluir-usuarios.scss',
})
export class ExcluirUsuarios implements OnInit {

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
        this.usuarios = resposta.users.filter(
          (usuario: any) => usuario.role !== 'admin'
        );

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
