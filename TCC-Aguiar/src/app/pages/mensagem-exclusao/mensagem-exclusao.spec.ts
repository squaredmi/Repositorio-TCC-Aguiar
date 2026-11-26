import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MensagemExclusao } from './mensagem-exclusao';

describe('MensagemExclusao', () => {
  let component: MensagemExclusao;
  let fixture: ComponentFixture<MensagemExclusao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MensagemExclusao],
    }).compileComponents();

    fixture = TestBed.createComponent(MensagemExclusao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
