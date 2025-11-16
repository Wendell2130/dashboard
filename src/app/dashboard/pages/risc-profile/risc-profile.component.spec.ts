import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RiscProfileComponent } from './risc-profile.component';

describe('RiscProfileComponent', () => {
  let component: RiscProfileComponent;
  let fixture: ComponentFixture<RiscProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RiscProfileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RiscProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
