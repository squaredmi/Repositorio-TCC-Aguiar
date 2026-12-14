
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-especificidades',
  standalone: true,
  imports: [FaixaInferior],
  templateUrl: './especificidades.html',
  styleUrl: './especificidades.scss',
})
export class Especificidades {

  constructor(public router: Router) {}

}
