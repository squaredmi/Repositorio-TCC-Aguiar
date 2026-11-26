import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-mensagem-exclusao',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './mensagem-exclusao.html',
  styleUrl: './mensagem-exclusao.scss'
})
export class MensagemExclusao {

}
