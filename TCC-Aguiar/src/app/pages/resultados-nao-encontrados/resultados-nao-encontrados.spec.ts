import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultadosNaoEncontrados } from './resultados-nao-encontrados';

describe('ResultadosNaoEncontrados', () => {
  let component: ResultadosNaoEncontrados;
  let fixture: ComponentFixture<ResultadosNaoEncontrados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultadosNaoEncontrados],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultadosNaoEncontrados);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
