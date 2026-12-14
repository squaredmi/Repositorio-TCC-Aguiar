import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-ler-denuncia',
  standalone: true,
  imports: [Sidebar, FaixaInferior, DatePipe],
  templateUrl: './ler-denuncia.html',
  styleUrl: './ler-denuncia.scss'
})
export class LerDenuncia implements OnInit {

  denuncia: any = null;
  carregando = true;
  mensagemErro = '';

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!id || !Number.isInteger(id)) {
      this.mensagemErro = 'Denúncia inválida.';
      this.carregando = false;
      return;
    }

    this.userService.getReportById(id).subscribe({
      next: (resposta) => {
        this.denuncia = resposta.report;
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao carregar denúncia:', erro);
        this.mensagemErro = 'Não foi possível carregar esta denúncia.';
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }
}