import { Component, signal, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Contato } from '../../app';

interface ContatoEmEdicao {
  id: number;
  form: FormGroup;
}

@Component({
  selector: 'app-tabela',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tabela.html',
  styleUrl: './tabela.css',
})
export class Tabela {
  private fb = inject(FormBuilder);

  contatos = input<Contato[]>([]);
  contatoExcluido = output<number>();
  contatoAtualizado = output<{ id: number; nome: string; telefone: string; email: string }>();

  contatoEmEdicao = signal<ContatoEmEdicao | null>(null);

  excluir(id: number): void {
    if (confirm('Tem certeza que deseja excluir este contato?')) {
      this.contatoExcluido.emit(id);
    }
  }

  iniciarEdicao(contato: Contato): void {
    const form = this.fb.group({
      nome: [contato.nome, [Validators.required, Validators.minLength(3)]],
      telefone: [contato.telefone, [Validators.required, Validators.pattern(/^\(\d{2}\)\s?\d{4,5}-\d{4}$/)]],
      email: [contato.email, [Validators.required, Validators.email]]
    });

    this.contatoEmEdicao.set({ id: contato.id, form });
  }

  salvarEdicao(): void {
    const edicao = this.contatoEmEdicao();
    if (edicao && edicao.form.valid) {
      const { nome, telefone, email } = edicao.form.value;
      this.contatoAtualizado.emit({ id: edicao.id, nome, telefone, email });
      this.contatoEmEdicao.set(null);
    }
  }

  cancelarEdicao(): void {
    this.contatoEmEdicao.set(null);
  }

  formatarTelefone(event: Event): void {
    const input = event.target as HTMLInputElement;
    let valor = input.value.replace(/\D/g, '');

    if (valor.length > 11) {
      valor = valor.slice(0, 11);
    }

    if (valor.length <= 2) {
      valor = valor ? `(${valor}` : '';
    } else if (valor.length <= 7) {
      valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
    } else {
      valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
    }

    const edicao = this.contatoEmEdicao();
    if (edicao) {
      edicao.form.get('telefone')?.setValue(valor, { emitEvent: false });
    }
  }

  estaEmEdicao(id: number): ContatoEmEdicao | false {
    const edicao = this.contatoEmEdicao();
    return edicao?.id === id ? edicao : false;
  }
}
