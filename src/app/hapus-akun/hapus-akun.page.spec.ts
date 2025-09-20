import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HapusAkunPage } from './hapus-akun.page';

describe('HapusAkunPage', () => {
  let component: HapusAkunPage;
  let fixture: ComponentFixture<HapusAkunPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(HapusAkunPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
