import { Component, signal } from '@angular/core';
import { Formulario } from './componentes/formulario/formulario';
import { Tabela } from './componentes/tabela/tabela';

export interface Contato {
  id: number;
  nome: string;
  telefone: string;
  email: string;
}

@Component({
  selector: 'app-root',
  imports: [Formulario, Tabela],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  contatos = signal<Contato[]>([]);
  private proximoId = signal(1);

  adicionarContato(nome: string, telefone: string, email: string): void {
    const novoContato: Contato = {
      id: this.proximoId(),
      nome,
      telefone,
      email
    };
    this.contatos.update(contatos => [...contatos, novoContato]);
    this.proximoId.update(id => id + 1);
  }

  atualizarContato(id: number, nome: string, telefone: string, email: string): void {
    this.contatos.update(contatos =>
      contatos.map(c =>
        c.id === id ? { ...c, nome, telefone, email } : c
      )
    );
  }

  excluirContato(id: number): void {
    this.contatos.update(contatos =>
      contatos.filter(c => c.id !== id)
    );
  }
}
