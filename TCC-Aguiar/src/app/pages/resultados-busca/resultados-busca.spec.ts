import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultadosBusca } from './resultados-busca';

describe('ResultadosBusca', () => {
  let component: ResultadosBusca;
  let fixture: ComponentFixture<ResultadosBusca>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultadosBusca],
    }).compileComponents();

    fixture = TestBed.createComponent(ResultadosBusca);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
