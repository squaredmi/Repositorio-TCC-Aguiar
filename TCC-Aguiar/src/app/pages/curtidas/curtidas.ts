import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-curtidas',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './curtidas.html',
  styleUrl: './curtidas.scss'
})
export class Curtidas {
  posts = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1
  }));
}