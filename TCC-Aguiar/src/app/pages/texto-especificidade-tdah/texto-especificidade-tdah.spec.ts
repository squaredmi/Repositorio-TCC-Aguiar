import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextoEspecificidadeTdah } from './texto-especificidade-tdah';

describe('TextoEspecificidadeTdah', () => {
  let component: TextoEspecificidadeTdah;
  let fixture: ComponentFixture<TextoEspecificidadeTdah>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextoEspecificidadeTdah],
    }).compileComponents();

    fixture = TestBed.createComponent(TextoEspecificidadeTdah);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
