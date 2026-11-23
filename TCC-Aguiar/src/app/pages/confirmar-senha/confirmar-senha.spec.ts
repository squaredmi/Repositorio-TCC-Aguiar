import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmarSenha } from './confirmar-senha';

describe('ConfirmarSenha', () => {
  let component: ConfirmarSenha;
  let fixture: ComponentFixture<ConfirmarSenha>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmarSenha],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmarSenha);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
