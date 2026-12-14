
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { UserService } from '../../services/user.service';
import { FollowService } from '../../services/followService';
import { FriendService } from '../../services/friendService';

@Component({
  selector: 'app-perfil-alheio',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './perfil-alheio.html',
  styleUrl: './perfil-alheio.scss',
})
export class PerfilAlheio implements OnInit {

  usuario: any = null;
  mensagemErro = '';

  seguindo = false;
  carregandoFollow = false;

  amigo = false;
  carregandoAmizade = false;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private followService: FollowService,
    private friendService: FriendService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isSafeInteger(id) || id <= 0) {
      this.mensagemErro = 'Perfil inválido.';
      return;
    }

    this.carregarPerfil(id);
    this.verificarFollow(id);
    this.verificarAmizade(id);
  }

  carregarPerfil(id: number): void {
    this.userService.getUserById(id).subscribe({
      next: (resposta) => {
        this.usuario = resposta;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar perfil:', erro);
        this.mensagemErro = 'Não foi possível carregar este perfil.';
        this.cdr.detectChanges();
      }
    });
  }

  verificarFollow(id: number): void {
    this.followService.getMyFollowing().subscribe({
      next: (resposta) => {
        this.seguindo = resposta.some(
          (usuario: any) => Number(usuario.id) === id
        );
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao verificar follow:', erro);
      }
    });
  }

  alternarFollow(): void {
    if (!this.usuario || this.carregandoFollow) {
      return;
    }

    const id = Number(this.usuario.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return;
    }

    this.carregandoFollow = true;

    const requisicao = this.seguindo
      ? this.followService.unfollowUser(id)
      : this.followService.followUser(id);

    requisicao.subscribe({
      next: () => {
        this.seguindo = !this.seguindo;
        this.carregandoFollow = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao atualizar follow:', erro);
        this.carregandoFollow = false;
        this.mensagemErro = 'Não foi possível atualizar o follow.';
        this.cdr.detectChanges();
      }
    });
  }

  verificarAmizade(id: number): void {
    this.friendService.getMyFriends().subscribe({
      next: (resposta) => {
        this.amigo = resposta.some(
          (usuario: any) => Number(usuario.id) === id
        );
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao verificar amizade:', erro);
      }
    });
  }

  alternarAmizade(): void {
    if (!this.usuario || this.carregandoAmizade) {
      return;
    }

    const id = Number(this.usuario.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return;
    }

    this.carregandoAmizade = true;

    const requisicao = this.amigo
      ? this.friendService.removeFriend(id)
      : this.friendService.addFriend(id);

    requisicao.subscribe({
      next: () => {
        this.amigo = !this.amigo;
        this.carregandoAmizade = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao atualizar amizade:', erro);
        this.carregandoAmizade = false;
        this.mensagemErro = 'Não foi possível atualizar a amizade.';
        this.cdr.detectChanges();
      }
    });
  }
}
