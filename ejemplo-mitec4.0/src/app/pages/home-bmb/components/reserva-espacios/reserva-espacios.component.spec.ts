import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservaEspaciosComponent } from './reserva-espacios.component';

describe('ReservaEspaciosComponent', () => {
  let component: ReservaEspaciosComponent;
  let fixture: ComponentFixture<ReservaEspaciosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservaEspaciosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservaEspaciosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
