
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { FriendService } from '../../services/friendService';

@Component({
  selector: 'app-amigos',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './amigos.html',
  styleUrl: './amigos.scss',
})
export class Amigos implements OnInit {

  amigos: any[] = [];
  carregando = true;
  mensagemErro = '';

  constructor(
    private friendService: FriendService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarAmigos();
  }

  carregarAmigos(): void {
    this.friendService.getMyFriends().subscribe({
      next: (resposta) => {
        this.amigos = resposta;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar amigos:', erro);
        this.mensagemErro = 'Não foi possível carregar seus amigos.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}
