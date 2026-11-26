import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExcluirConta } from './excluir-conta';

describe('ExcluirConta', () => {
  let component: ExcluirConta;
  let fixture: ComponentFixture<ExcluirConta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExcluirConta],
    }).compileComponents();

    fixture = TestBed.createComponent(ExcluirConta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
