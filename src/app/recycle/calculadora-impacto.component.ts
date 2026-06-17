import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-calculadora-impacto',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './calculadora-impacto.component.html',
    styleUrls: ['./calculadora-impacto.component.css']
})
export class CalculadoraImpactoComponent {
    // Estado atual selecionado (1 = Boas-vindas, 2 = Login Vazio, 3 = Login Preenchido)
    interfaceAtiva: number = 1;

    // Variáveis para guardar os valores calculados da simulação
    qtdPet: number = 0;
    qtdPapelao: number = 0;

    // Função chamada ao clicar nos botões de controle do protótipo
    mudarInterface(numeroInterface: number): void{
        this.interfaceAtiva = numeroInterface;

        // Simula dados diferentes baseados na interface que o usuário escolheu clicar
        if (numeroInterface === 1) {
            this.qtdPet = 0;
            this.qtdPapelao = 0;
        } else if (numeroInterface === 2) {
            this.qtdPet = 12; // Exemplo: Simula dados iniciais de um usuário novo
            this.qtdPapelao = 3;
        } else if (numeroInterface === 3) {
            this.qtdPet = 45; // Exemplo: Simulad dodos acumulados de um login ativo
            this.qtdPapelao = 15;
        }
    }

    // Gets que realizam o cálculo matemático automaticamente para a tela
    get totalAguaEconomizada(): number {
        // Cada PET economiza 0.5L, cada kg de Papelão economiza 26L
        return (this.qtdPet * 0.5) + (this.qtdPapelao * 26);
    }

    get totalCo2Evitado(): number {
        // Cada PET evita 40g, cada kg de Papelão evita 900g
        return (this.qtdPet * 40) + (this.qtdPapelao * 900);
    }
}