import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TargetaClasse } from './targeta-classe';
import { Classe } from '../../models/classe';

describe('TargetaClasse', () => {
  let component: TargetaClasse;
  let fixture: ComponentFixture<TargetaClasse>;

  const spinning: Classe = {
    id: '1',
    nom: 'Spinning',
    dia: 'Dimarts',
    hora: '19:00',
    sala: 'Sala 2',
    places: 20,
    ocupades: 17,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TargetaClasse],
    }).compileComponents();

    fixture = TestBed.createComponent(TargetaClasse);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('classe', spinning);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('mostra «Classe plena» i desactiva el botó si no queden places', async () => {
    fixture.componentRef.setInput('classe', { ...spinning, ocupades: 20 });
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Classe plena');
    expect(el.querySelector('button')?.disabled).toBe(true);
  });
});
