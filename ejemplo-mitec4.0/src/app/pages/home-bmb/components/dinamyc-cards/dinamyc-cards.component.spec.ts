import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DinamycCardsComponent } from './dinamyc-cards.component';

describe('DinamycCardsComponent', () => {
  let component: DinamycCardsComponent;
  let fixture: ComponentFixture<DinamycCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DinamycCardsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DinamycCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
