import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-denuncias-admin',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './denuncias-admin.html',
  styleUrl: './denuncias-admin.scss',
})
export class DenunciasAdmin implements OnInit {

  denuncias: any[] = [];
  carregando = true;
  mensagemErro = '';

  constructor(
    private userService: UserService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carregarDenuncias();
  }

  carregarDenuncias(): void {
    this.userService.getAllReports().subscribe({
      next: (resposta) => {
        this.denuncias = resposta.reports;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar denúncias:', erro);
        this.mensagemErro = 'Não foi possível carregar as denúncias.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  abrirDenuncia(id: number): void {
    this.router.navigate(['/ler-denuncia', id]);
  }
}