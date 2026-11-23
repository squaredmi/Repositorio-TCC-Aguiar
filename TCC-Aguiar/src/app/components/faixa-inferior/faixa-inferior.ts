
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-faixa-inferior',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './faixa-inferior.html',
  styleUrl: './faixa-inferior.scss',
})
export class FaixaInferior {

  constructor(private router: Router) {}

  get estaNaPaginaContato(): boolean {
    return this.router.url.startsWith('/contato');
  }

  get estaNaPaginaEspecificidades(): boolean {
    return this.router.url.startsWith('/especificidades');
  }

}
