
import { Component } from '@angular/core';
import { Sidebar } from '../../components/sidebar/sidebar';
import { FaixaInferior } from '../../components/faixa-inferior/faixa-inferior';
import { ReportService } from '../../services/reportService';
import { ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-denunciar',
  standalone: true,
  imports: [CommonModule, Sidebar, FaixaInferior],
  templateUrl: './denunciar.html',
  styleUrl: './denunciar.scss'
})
export class Denunciar {

  conteudoDenuncia = '';
  mensagem = '';
  enviando = false;

  constructor(
    private reportService: ReportService,
    private cdr: ChangeDetectorRef
  ) {}

  enviarDenuncia(): void {
    this.mensagem = '';

    if (!this.conteudoDenuncia.trim()) {
      this.mensagem = 'Escreva sua denúncia antes de enviar.';
      return;
    }

    this.enviando = true;

    this.reportService.enviarDenuncia(this.conteudoDenuncia).subscribe({
      next: () => {
        this.mensagem = 'Denúncia enviada com sucesso!';
        this.conteudoDenuncia = '';
        this.enviando = false;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error('Erro ao enviar denúncia:', erro);
        this.mensagem = 'Não foi possível enviar sua denúncia.';
        this.enviando = false;
        this.cdr.detectChanges();
      }
    });
  }

}
