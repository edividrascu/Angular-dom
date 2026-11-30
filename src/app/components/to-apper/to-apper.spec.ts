import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToApper } from './to-apper';

describe('ToApper', () => {
  let component: ToApper;
  let fixture: ComponentFixture<ToApper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToApper],
    }).compileComponents();

    fixture = TestBed.createComponent(ToApper);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
