import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TesthomePage } from './testhome.page';

describe('TesthomePage', () => {
  let component: TesthomePage;
  let fixture: ComponentFixture<TesthomePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TesthomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
