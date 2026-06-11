import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recycle',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recycle.html',
  styleUrl: './recycle.css',
})
export class RecycleComponent {
    // Controle de Abas/Telas da Landing Page
    telaAtual: 'home' | 'login' | 'cadastro' = 'home';

    // Modelo para capturar os dados do futuro Banco de Dados
    usuario = { email: '', senha: '', tipo: 'reciclador' };

    // Lista de pontos de coleta fictícios para simular o Google Maps
    pontosColeta = [
      { nome: 'Ecoponto Central - Metal e Vidro', distancia: '800m', endereco: 'Av. das Nações, 1200' },
      { nome: 'Coleta Seletiva Resíduos SP - Plásticos', distancia: '1.5km', endereco: 'Rua Verde, 45' },
    { nome: 'Recicla-Mais Logística Reversa', distancia: '2.3km', endereco: 'Alameda Industrial, 310' }
  ];

  // FAQ - Dúvidas comuns de novos usuários
  faqs = [
    {
      pergunta: 'O projeto ReCycle é pago?',
      resposta: 'Não! Para os recicladores comuns (pessoas físicas), o aplicativo é 100% gratuito. Para as empresas coletoras, haverá planos premium de assinatura para acesso a relatórios avançados de rotas.',
      aberta: false
    },
    {
      pergunta: 'Como funciona a coleta de dados do Reciclador?',
      resposta: 'Coletamos dados básicos de cadastro (nome, e-mail) e a sua localização atual via GPS para rastrear e indicar os pontos de descarte e rotas de coleta mais próximas de você.',
      aberta: false
    },
    {
      pergunta: 'Como funciona a coleta de dados da Empresa (Coletor)?',
      resposta: 'As empresas cadastram seus dados jurídicos (CNPJ, Razão Social), os tipos de resíduos que operam (eletrônicos, orgânicos, recicláveis comuns) e suas frotas para otimização no mapa.',
      aberta: false
    }
  ];

  irParaTela(tela: 'home' | 'login' | 'cadastro') {
    this.telaAtual = tela;
  }

  toggleFaq(index: number) {
    this.faqs[index].aberta = !this.faqs[index].aberta;
  }

  fazerLogin() {
    alert(`Futura integração: Autenticando ${this.usuario.email} no Banco de Dados como ${this.usuario.tipo}!`);
  }
}
