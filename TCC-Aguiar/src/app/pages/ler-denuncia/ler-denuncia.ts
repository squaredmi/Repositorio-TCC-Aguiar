import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-ler-denuncia',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './ler-denuncia.html',
  styleUrl: './ler-denuncia.scss'
})
export class LerDenuncia {

}
