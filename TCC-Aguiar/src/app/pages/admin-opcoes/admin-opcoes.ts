import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-admin-opcoes',
  standalone: true,
  imports: [RouterLink, Sidebar, FaixaInferior],
  templateUrl: './admin-opcoes.html',
  styleUrl: './admin-opcoes.scss',
})
export class AdminOpcoes {}
