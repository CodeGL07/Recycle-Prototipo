import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- Obrigatório para o *ngIf funcionar

@Component({
  selector: 'app-recycle',
  standalone: true,
  imports: [CommonModule], // <-- Ativa as diretivas estruturais como *ngIf
  templateUrl: './recycle.html',
  styleUrl: './recycle.css'
})
export class RecycleComponent {
  // Estado inicial (1 = Boas-vindas)
  interfaceAtiva: number = 1;

  // Função que os botões do HTML vão chamar ao clicar
  mudarInterface(numeroInterface: number): void {
    this.interfaceAtiva = numeroInterface;
  }
}