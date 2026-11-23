import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss',
})
export class Perfil {}
