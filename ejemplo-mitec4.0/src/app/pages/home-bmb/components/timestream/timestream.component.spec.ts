import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimestreamComponent } from './timestream.component';

describe('TimestreamComponent', () => {
  let component: TimestreamComponent;
  let fixture: ComponentFixture<TimestreamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TimestreamComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TimestreamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
