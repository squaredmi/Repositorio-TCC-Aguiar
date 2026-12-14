
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-excluir-conta',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './excluir-conta.html',
  styleUrl: './excluir-conta.scss'
})
export class ExcluirConta {

  senha = '';
  mensagemErro = '';
  excluindo = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  confirmarExclusao(): void {
    this.mensagemErro = '';

    if (!this.senha) {
      this.mensagemErro = '';
      return;
    }

    this.excluindo = true;

    this.userService.deleteMe(this.senha).subscribe({
      next: () => {
        this.router.navigate(['/conta-excluida']);
      },
      error: (erro) => {
        this.mensagemErro =
          erro.error?.message || 'Não foi possível excluir sua conta.';

        this.excluindo = false;
      }
    });
  }

  cancelarExclusao(): void {
    this.router.navigate(['/opcoes']);
  }
}
