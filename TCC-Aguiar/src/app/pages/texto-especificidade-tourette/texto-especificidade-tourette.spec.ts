import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextoEspecificidadeTourette } from './texto-especificidade-tourette';

describe('TextoEspecificidadeTourette', () => {
  let component: TextoEspecificidadeTourette;
  let fixture: ComponentFixture<TextoEspecificidadeTourette>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextoEspecificidadeTourette],
    }).compileComponents();

    fixture = TestBed.createComponent(TextoEspecificidadeTourette);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
