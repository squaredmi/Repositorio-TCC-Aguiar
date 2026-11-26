import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContaExcluida } from './conta-excluida';

describe('ContaExcluida', () => {
  let component: ContaExcluida;
  let fixture: ComponentFixture<ContaExcluida>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContaExcluida],
    }).compileComponents();

    fixture = TestBed.createComponent(ContaExcluida);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
