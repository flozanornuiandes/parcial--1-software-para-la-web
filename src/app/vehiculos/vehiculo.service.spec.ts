import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { VehiculoService } from './vehiculo.service';
import { Vehiculo } from './vehiculo';

describe('VehiculoService', () => {
  let service: VehiculoService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [VehiculoService, provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(VehiculoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch vehicles from API', () => {
    const mockVehiculos: Vehiculo[] = [
      new Vehiculo(1, 'Renault', 'Kangoo', 'VU Express', 2017, 93272, 'Blanco', 'https://example.com/image1.jpg'),
      new Vehiculo(2, 'Chevrolet', 'Spark', 'Life', 2018, 55926, 'Plata', 'https://example.com/image2.jpg')
    ];

    service.getVehiculos().subscribe((vehiculos) => {
      expect(vehiculos).toEqual(mockVehiculos);
      expect(vehiculos.length).toBe(2);
    });

    const req = httpMock.expectOne('https://gist.githubusercontent.com/josejbocanegra/17bb8c76405e43655d551a90800c8a81/raw/d41b4acc3457e51e7533fad6d5e9925ee9676457/202212_MISW4104_Grupo1.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockVehiculos);
  });
});
