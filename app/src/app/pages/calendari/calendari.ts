import { Component, signal } from '@angular/core';
import { TargetaClasse } from '../../shared/targeta-classe/targeta-classe';
import { Classe } from '../../models/classe';

@Component({
  imports: [TargetaClasse],
  selector: 'app-calendari',
  styleUrl: './calendari.css',
  templateUrl: './calendari.html',
})
export class Calendari {
  classes = signal<Classe[]>([
    { id: '1', nom: 'Spinning', dia: 'Dimarts', hora: '19:00', sala: 'Sala 2', places: 20, ocupades: 17 },
    { id: '2', nom: 'Ioga', dia: 'Dimarts', hora: '18:00', sala: 'Sala 1', places: 15, ocupades: 10 },
    { id: '3', nom: 'Pilates', dia: 'Dimarts', hora: '20:00', sala: 'Sala 1', places: 12, ocupades: 12 },
    { id: '4', nom: 'Body Pump', dia: 'Dimecres', hora: '09:30', sala: 'Sala 3', places: 25, ocupades: 8 },
    { id: '5', nom: 'Zumba', dia: 'Dijous', hora: '19:30', sala: 'Sala 2', places: 30, ocupades: 29 },
  ]);

  missatge = signal('');

  // El Calendari decideix què passa en reservar; la targeta només avisa
  reservar(classe: Classe) {
    this.classes.update((llista) =>
      llista.map((c) => (c.id === classe.id ? { ...c, ocupades: c.ocupades + 1 } : c)),
    );
    this.missatge.set(`Reserva feta: ${classe.nom}, ${classe.dia} a les ${classe.hora}.`);
  }
}
