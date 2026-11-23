import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-alterar-nome-usuario',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './alterar-nome-usuario.html',
  styleUrl: './alterar-nome-usuario.scss',
})
export class AlterarNomeUsuario {}