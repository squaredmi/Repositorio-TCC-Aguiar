
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-mensagem-exclusao',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './mensagem-exclusao.html',
  styleUrl: './mensagem-exclusao.scss'
})
export class MensagemExclusao implements OnInit {

  usuarioId!: number;
  mensagem = '';
  senha = '';
  mensagemErro = '';
  enviando = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.usuarioId = Number(this.route.snapshot.paramMap.get('id'));
  }

  enviar(): void {
    this.mensagemErro = '';

    if (!this.mensagem.trim()) {
      this.mensagemErro = 'Escreva o motivo da exclusão.';
      return;
    }

    if (!this.senha) {
      this.mensagemErro = 'Informe sua senha de administrador.';
      return;
    }

    this.enviando = true;

    this.userService.deleteUserById(
      this.usuarioId,
      this.senha,
      this.mensagem
    ).subscribe({
      next: () => {
        this.router.navigate(['/conta-excluida']);
      },
      error: (erro) => {
        this.mensagemErro =
          erro.error?.message || 'Não foi possível excluir a conta.';

        this.enviando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
