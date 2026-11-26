import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-denuncia',
  standalone: true,
  imports: [Sidebar, FaixaInferior, RouterLink],
  templateUrl: './denuncia.html',
  styleUrl: './denuncia.scss'
})
export class Denuncia {
}