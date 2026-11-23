import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminOpcoes } from './admin-opcoes';

describe('AdminOpcoes', () => {
  let component: AdminOpcoes;
  let fixture: ComponentFixture<AdminOpcoes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminOpcoes],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminOpcoes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
