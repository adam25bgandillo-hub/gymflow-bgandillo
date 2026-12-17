import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Calendari } from './calendari';

describe('Calendari', () => {
  let component: Calendari;
  let fixture: ComponentFixture<Calendari>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Calendari],
    }).compileComponents();

    fixture = TestBed.createComponent(Calendari);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('mostra el missatge en reservar Ioga', async () => {
    const el: HTMLElement = fixture.nativeElement;
    const botoIoga = el.querySelectorAll('app-targeta-classe button')[1] as HTMLButtonElement;
    botoIoga.click();
    await fixture.whenStable();
    expect(el.querySelector('[aria-live]')?.textContent).toContain('Reserva feta: Ioga');
  });
});
