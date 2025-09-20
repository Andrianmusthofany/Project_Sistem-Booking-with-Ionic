import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListMotorPage } from './list-motor.page';

describe('ListMotorPage', () => {
  let component: ListMotorPage;
  let fixture: ComponentFixture<ListMotorPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ListMotorPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
