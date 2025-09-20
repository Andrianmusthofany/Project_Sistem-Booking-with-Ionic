import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyProfile2Page } from './my-profile2.page';

describe('MyProfile2Page', () => {
  let component: MyProfile2Page;
  let fixture: ComponentFixture<MyProfile2Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MyProfile2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
