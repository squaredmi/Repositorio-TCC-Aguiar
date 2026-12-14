import { Component } from '@angular/core';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-texto-especificidade-dislexia',
  standalone: true,
  imports: [FaixaInferior],
  templateUrl: './texto-especificidade-dislexia.html',
  styleUrl: './texto-especificidade-dislexia.scss'
})
export class TextoEspecificidadeDislexia {}