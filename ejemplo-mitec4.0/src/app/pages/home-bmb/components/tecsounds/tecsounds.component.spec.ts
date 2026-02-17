import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TecsoundsComponent } from './tecsounds.component';

describe('TecsoundsComponent', () => {
  let component: TecsoundsComponent;
  let fixture: ComponentFixture<TecsoundsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TecsoundsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TecsoundsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
