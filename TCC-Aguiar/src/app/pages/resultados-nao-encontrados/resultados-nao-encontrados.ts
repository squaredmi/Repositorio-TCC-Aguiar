import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-resultados-nao-encontrados',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './resultados-nao-encontrados.html',
  styleUrl: './resultados-nao-encontrados.scss'
})
export class ResultadosNaoEncontrados {}
