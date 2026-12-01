import { Component } from '@angular/core';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-texto-especificidade-tea',
  standalone: true,
  imports: [FaixaInferior],
  templateUrl: './texto-especificidade-tea.html',
  styleUrl: './texto-especificidade-tea.scss'
})
export class TextoEspecificidadeTea {}