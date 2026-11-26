import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Denuncia } from './denuncia';

describe('Denuncia', () => {
  let component: Denuncia;
  let fixture: ComponentFixture<Denuncia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Denuncia],
    }).compileComponents();

    fixture = TestBed.createComponent(Denuncia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
