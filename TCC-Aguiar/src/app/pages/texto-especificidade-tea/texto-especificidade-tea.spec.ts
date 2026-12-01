import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextoEspecificidadeTea } from './texto-especificidade-tea';

describe('TextoEspecificidadeTea', () => {
  let component: TextoEspecificidadeTea;
  let fixture: ComponentFixture<TextoEspecificidadeTea>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextoEspecificidadeTea],
    }).compileComponents();

    fixture = TestBed.createComponent(TextoEspecificidadeTea);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
