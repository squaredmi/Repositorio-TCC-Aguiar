import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExcluirUsuarios } from './excluir-usuarios';

describe('ExcluirUsuarios', () => {
  let component: ExcluirUsuarios;
  let fixture: ComponentFixture<ExcluirUsuarios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExcluirUsuarios],
    }).compileComponents();

    fixture = TestBed.createComponent(ExcluirUsuarios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
