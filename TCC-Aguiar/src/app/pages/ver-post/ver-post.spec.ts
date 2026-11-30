import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerPost } from './ver-post';

describe('VerPost', () => {
  let component: VerPost;
  let fixture: ComponentFixture<VerPost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerPost],
    }).compileComponents();

    fixture = TestBed.createComponent(VerPost);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
