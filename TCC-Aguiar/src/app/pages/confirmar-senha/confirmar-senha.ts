import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-confirmar-senha',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './confirmar-senha.html',
  styleUrl: './confirmar-senha.scss',
})
export class ConfirmarSenha {}