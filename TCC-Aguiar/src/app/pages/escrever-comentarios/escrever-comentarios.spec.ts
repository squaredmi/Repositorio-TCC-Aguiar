import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EscreverComentarios } from './escrever-comentarios';

describe('EscreverComentarios', () => {
  let component: EscreverComentarios;
  let fixture: ComponentFixture<EscreverComentarios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EscreverComentarios],
    }).compileComponents();

    fixture = TestBed.createComponent(EscreverComentarios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
