import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-denunciar',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './denunciar.html',
  styleUrl: './denunciar.scss'
})
export class Denunciar {

}
