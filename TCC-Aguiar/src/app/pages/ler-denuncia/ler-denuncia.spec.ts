import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LerDenuncia } from './ler-denuncia';

describe('LerDenuncia', () => {
  let component: LerDenuncia;
  let fixture: ComponentFixture<LerDenuncia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LerDenuncia],
    }).compileComponents();

    fixture = TestBed.createComponent(LerDenuncia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
