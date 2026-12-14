import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextoEspecificidadeDislexia } from './texto-especificidade-dislexia';

describe('TextoEspecificidadeDislexia', () => {
  let component: TextoEspecificidadeDislexia;
  let fixture: ComponentFixture<TextoEspecificidadeDislexia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextoEspecificidadeDislexia],
    }).compileComponents();

    fixture = TestBed.createComponent(TextoEspecificidadeDislexia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
