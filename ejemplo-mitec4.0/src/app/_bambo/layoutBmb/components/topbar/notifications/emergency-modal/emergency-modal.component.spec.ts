import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmergencyModalComponent } from './emergency-modal.component';

describe('EmergencyModalComponent', () => {
  let component: EmergencyModalComponent;
  let fixture: ComponentFixture<EmergencyModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmergencyModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmergencyModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
