
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import {
  NotificationService,
  Notification
} from '../../services/notificationService';

@Component({
  selector: 'app-notificacoes',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './notificacoes.html',
  styleUrl: './notificacoes.scss'
})
export class Notificacoes implements OnInit {

  notificacoes: Notification[] = [];
  carregando = true;
  erro = '';

  constructor(
    private notificationService: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarNotificacoes();
  }

  carregarNotificacoes(): void {
    this.notificationService.getNotifications().subscribe({
      next: (resposta) => {
        this.notificacoes = resposta.notifications;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar notificações:', erro);
        this.erro = 'Não foi possível carregar as notificações.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  getMensagem(tipo: string): string {
    switch (tipo) {
      case 'like':
        return 'curtiu sua publicação.';

      case 'comment':
        return 'comentou na sua publicação.';

      case 'follow':
        return 'começou a seguir você.';

      case 'report':
        return 'enviou uma denúncia para a administração.';

      default:
        return 'interagiu com você.';
    }
  }
}
