import { Component } from '@angular/core';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [FaixaInferior],
  templateUrl: './contato.html',
  styleUrl: './contato.scss',
})
export class Contato {

}