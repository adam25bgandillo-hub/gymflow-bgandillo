import { Component, computed, input, output } from '@angular/core';
import { Boto } from '../boto/boto';
import { Classe } from '../../models/classe';

@Component({
  imports: [Boto],
  selector: 'app-targeta-classe',
  styleUrl: './targeta-classe.css',
  templateUrl: './targeta-classe.html',
})
export class TargetaClasse {
  // Obligatori: una targeta sense classe no té sentit
  classe = input.required<Classe>();
  reserva = output<Classe>();

  lliures = computed(() => this.classe().places - this.classe().ocupades);
}
