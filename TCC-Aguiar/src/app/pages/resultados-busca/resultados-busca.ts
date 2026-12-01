import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-resultados-busca',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './resultados-busca.html',
  styleUrl: './resultados-busca.scss'
})
export class ResultadosBusca {}
