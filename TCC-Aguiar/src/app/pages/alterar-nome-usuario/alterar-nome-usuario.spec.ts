import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlterarNomeUsuario } from './alterar-nome-usuario';

describe('AlterarNomeUsuario', () => {
  let component: AlterarNomeUsuario;
  let fixture: ComponentFixture<AlterarNomeUsuario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlterarNomeUsuario],
    }).compileComponents();

    fixture = TestBed.createComponent(AlterarNomeUsuario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
