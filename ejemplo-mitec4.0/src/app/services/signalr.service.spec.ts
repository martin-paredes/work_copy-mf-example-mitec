import { TestBed } from '@angular/core/testing';

import { SignalRService } from './signalr.service';  // Asegúrate de que aquí tiene la "R" mayúscula

describe('SignalRService', () => {
  let service: SignalRService;  // Aquí también asegúrate de que la "R" está en mayúscula

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SignalRService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
