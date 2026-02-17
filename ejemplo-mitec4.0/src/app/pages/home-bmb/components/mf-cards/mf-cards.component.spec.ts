import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MfCardsComponent } from './mf-cards.component';

describe('MfCardsComponent', () => {
  let component: MfCardsComponent;
  let fixture: ComponentFixture<MfCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MfCardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MfCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
