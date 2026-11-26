import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-excluir-usuarios',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './excluir-usuarios.html',
  styleUrl: './excluir-usuarios.scss',
})
export class ExcluirUsuarios {
  usuarios = [
    { id: 1, nome: 'Username01' },
    { id: 2, nome: 'Username02' },
    { id: 3, nome: 'Username03' },
    { id: 4, nome: 'Username04' },
    { id: 5, nome: 'Username05' },
    { id: 6, nome: 'Username06' },
    { id: 7, nome: 'Username07' },
    { id: 8, nome: 'Username08' },
    { id: 9, nome: 'Username09' },
    { id: 10, nome: 'Username10' },
    { id: 11, nome: 'Username11' },
    { id: 12, nome: 'Username12' },
    { id: 13, nome: 'Username13' },
    { id: 14, nome: 'Username14' },
    { id: 15, nome: 'Username15' },
  ];
}