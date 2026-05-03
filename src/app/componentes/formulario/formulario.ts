import { Component, signal, inject, output } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  private fb = inject(FormBuilder);
  
  contatoAdicionado = output<{ nome: string; telefone: string; email: string }>();

  form: FormGroup;
  submitted = signal(false);

  constructor() {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      telefone: ['', [Validators.required, Validators.pattern(/^\(\d{2}\)\s?\d{4,5}-\d{4}$/)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get nome() {
    return this.form.get('nome');
  }

  get telefone() {
    return this.form.get('telefone');
  }

  get email() {
    return this.form.get('email');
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

    this.form.get('telefone')?.setValue(valor, { emitEvent: false });
  }

  inserir(): void {
    this.submitted.set(true);

    if (this.form.valid) {
      const { nome, telefone, email } = this.form.value;
      this.contatoAdicionado.emit({ nome, telefone, email });
      this.form.reset();
      this.submitted.set(false);
    }
  }
}
