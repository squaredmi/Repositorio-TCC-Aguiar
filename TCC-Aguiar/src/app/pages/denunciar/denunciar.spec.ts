import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Denunciar } from './denunciar';

describe('Denunciar', () => {
  let component: Denunciar;
  let fixture: ComponentFixture<Denunciar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Denunciar],
    }).compileComponents();

    fixture = TestBed.createComponent(Denunciar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
