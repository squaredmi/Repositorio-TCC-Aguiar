import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DenunciasAdmin } from './denuncias-admin';

describe('DenunciasAdmin', () => {
  let component: DenunciasAdmin;
  let fixture: ComponentFixture<DenunciasAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DenunciasAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(DenunciasAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
