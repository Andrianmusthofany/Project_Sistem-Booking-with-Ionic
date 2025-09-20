import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyDatetimePage } from './my-datetime.page';

describe('MyDatetimePage', () => {
  let component: MyDatetimePage;
  let fixture: ComponentFixture<MyDatetimePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MyDatetimePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
