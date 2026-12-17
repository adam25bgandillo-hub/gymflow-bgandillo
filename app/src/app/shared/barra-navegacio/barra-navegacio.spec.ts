import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BarraNavegacio } from './barra-navegacio';

describe('BarraNavegacio', () => {
  let component: BarraNavegacio;
  let fixture: ComponentFixture<BarraNavegacio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarraNavegacio],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BarraNavegacio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
