import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecServicesComponent } from './tec-services.component';

describe('TecServicesComponent', () => {
  let component: TecServicesComponent;
  let fixture: ComponentFixture<TecServicesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecServicesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TecServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
