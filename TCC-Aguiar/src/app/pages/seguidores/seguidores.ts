
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { FollowService } from '../../services/followService';

@Component({
  selector: 'app-seguidores',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './seguidores.html',
  styleUrl: './seguidores.scss',
})
export class Seguidores implements OnInit {

  seguidores: any[] = [];
  carregando = true;
  mensagemErro = '';

  constructor(
    private followService: FollowService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarSeguidores();
  }

  carregarSeguidores(): void {
    this.followService.getMyFollowers().subscribe({
      next: (resposta) => {
        this.seguidores = resposta;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar seguidores:', erro);
        this.mensagemErro = 'Não foi possível carregar seus seguidores.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
