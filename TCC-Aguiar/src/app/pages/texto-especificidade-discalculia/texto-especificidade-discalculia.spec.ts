import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextoEspecificidadeDiscalculia } from './texto-especificidade-discalculia';

describe('TextoEspecificidadeDiscalculia', () => {
  let component: TextoEspecificidadeDiscalculia;
  let fixture: ComponentFixture<TextoEspecificidadeDiscalculia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextoEspecificidadeDiscalculia],
    }).compileComponents();

    fixture = TestBed.createComponent(TextoEspecificidadeDiscalculia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
