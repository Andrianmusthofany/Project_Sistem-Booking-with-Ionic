import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestDateTimePage } from './test-date-time.page';

describe('TestDateTimePage', () => {
  let component: TestDateTimePage;
  let fixture: ComponentFixture<TestDateTimePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TestDateTimePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
