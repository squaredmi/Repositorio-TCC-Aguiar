import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Especificidades } from './especificidades';

describe('Especificidades', () => {
  let component: Especificidades;
  let fixture: ComponentFixture<Especificidades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Especificidades],
    }).compileComponents();

    fixture = TestBed.createComponent(Especificidades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
