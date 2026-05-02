import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignOutButton } from './sign-out-button';

describe('SignOutButton', () => {
  let component: SignOutButton;
  let fixture: ComponentFixture<SignOutButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignOutButton],
    }).compileComponents();

    fixture = TestBed.createComponent(SignOutButton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
