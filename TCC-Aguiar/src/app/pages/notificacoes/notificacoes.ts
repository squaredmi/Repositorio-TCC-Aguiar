import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-notificacoes',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './notificacoes.html',
  styleUrl: './notificacoes.scss'
})
export class Notificacoes {

  notificacoes = [
    {
      username: 'Username1',
      mensagem: 'curtiu seu post.',
      tipo: 'curtida'
    },
    {
      username: 'Username2',
      mensagem: 'comentou no seu post.',
      tipo: 'comentario'
    },
    {
      username: 'Username3',
      mensagem: 'começou a seguir você.',
      tipo: 'seguidor'
    },
    {
      username: 'Username4',
      mensagem: 'curtiu seu post.',
      tipo: 'curtida'
    },
    {
      username: 'Username5',
      mensagem: 'comentou no seu post.',
      tipo: 'comentario'
    },
    {
      username: 'Username6',
      mensagem: 'começou a seguir você.',
      tipo: 'seguidor'
    }
  ];

}
