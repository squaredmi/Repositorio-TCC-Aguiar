import { Component } from '@angular/core';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-texto-especificidade-tdah',
  standalone: true,
  imports: [FaixaInferior],
  templateUrl: './texto-especificidade-tdah.html',
  styleUrl: './texto-especificidade-tdah.scss'
})
export class TextoEspecificidadeTdah {}