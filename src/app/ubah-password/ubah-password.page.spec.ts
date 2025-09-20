import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UbahPasswordPage } from './ubah-password.page';

describe('UbahPasswordPage', () => {
  let component: UbahPasswordPage;
  let fixture: ComponentFixture<UbahPasswordPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UbahPasswordPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
