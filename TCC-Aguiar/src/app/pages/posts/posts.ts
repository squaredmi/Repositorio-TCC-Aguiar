import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [Sidebar, FaixaInferior],
  templateUrl: './posts.html',
  styleUrl: './posts.scss',
})
export class Posts {

  // Publicações ilustrativas para testar o feed.
  // Posteriormente, esses dados serão substituídos
  // pelas publicações recebidas do banco de dados.

  posts = [
    { id: 1 },
    { id: 2 },
    { id: 3 },
    { id: 4 },
    { id: 5 },
    { id: 6 },
    { id: 7 },
    { id: 8 },
    { id: 9 },
  ];

}
