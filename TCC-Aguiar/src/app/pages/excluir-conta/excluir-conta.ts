import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-excluir-conta',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './excluir-conta.html',
  styleUrl: './excluir-conta.scss'
})
export class ExcluirConta {
}