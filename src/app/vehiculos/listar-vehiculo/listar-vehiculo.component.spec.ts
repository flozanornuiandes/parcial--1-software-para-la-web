import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { faker } from '@faker-js/faker';

import { ListarVehiculoComponent } from './listar-vehiculo.component';
import { VehiculoService } from '../vehiculo.service';
import { Vehiculo } from '../vehiculo';

describe('ListarVehiculoComponent', () => {
  let component: ListarVehiculoComponent;
  let fixture: ComponentFixture<ListarVehiculoComponent>;
  let debug: DebugElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarVehiculoComponent],
      providers: [VehiculoService, provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarVehiculoComponent);
    component = fixture.componentInstance;
    debug = fixture.debugElement;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have a table with 3 rows plus header', () => {
    component.vehiculos = [
      new Vehiculo(
        faker.number.int({ min: 1, max: 1000 }),
        faker.vehicle.manufacturer(),
        faker.vehicle.model(),
        faker.vehicle.type(),
        faker.number.int({ min: 2000, max: 2024 }),
        faker.number.int({ min: 0, max: 200000 }),
        faker.vehicle.color(),
        faker.image.url()
      ),
      new Vehiculo(
        faker.number.int({ min: 1, max: 1000 }),
        faker.vehicle.manufacturer(),
        faker.vehicle.model(),
        faker.vehicle.type(),
        faker.number.int({ min: 2000, max: 2024 }),
        faker.number.int({ min: 0, max: 200000 }),
        faker.vehicle.color(),
        faker.image.url()
      ),
      new Vehiculo(
        faker.number.int({ min: 1, max: 1000 }),
        faker.vehicle.manufacturer(),
        faker.vehicle.model(),
        faker.vehicle.type(),
        faker.number.int({ min: 2000, max: 2024 }),
        faker.number.int({ min: 0, max: 200000 }),
        faker.vehicle.color(),
        faker.image.url()
      )
    ];

    fixture.detectChanges();

    const tableRows = debug.queryAll(By.css('tbody tr'));

    expect(tableRows.length).toBe(3);

    const headerRow = debug.query(By.css('thead tr'));
    expect(headerRow).toBeTruthy();

    const headerCells = debug.queryAll(By.css('thead th'));
    expect(headerCells.length).toBe(4);
  });

  it('should calculate brand counts correctly', () => {
    component.vehiculos = [
      new Vehiculo(1, 'Renault', 'Kangoo', 'VU Express', 2017, 93272, 'Blanco', 'https://example.com/image1.jpg'),
      new Vehiculo(2, 'Renault', 'Logan', 'Expression', 2018, 55926, 'Plata', 'https://example.com/image2.jpg'),
      new Vehiculo(3, 'Chevrolet', 'Spark', 'Life', 2019, 32000, 'Rojo', 'https://example.com/image3.jpg')
    ];

    component.calculateMarcaCounts();

    expect(component.marcaCounts.length).toBe(2);

    const renaultCount = component.marcaCounts.find(item => item.marca === 'Renault');
    expect(renaultCount?.count).toBe(2);

    const chevroletCount = component.marcaCounts.find(item => item.marca === 'Chevrolet');
    expect(chevroletCount?.count).toBe(1);
  });

  it('should display brand counts in the DOM', () => {
    component.vehiculos = [
      new Vehiculo(1, 'Renault', 'Kangoo', 'VU Express', 2017, 93272, 'Blanco', 'https://example.com/image1.jpg'),
      new Vehiculo(2, 'Renault', 'Logan', 'Expression', 2018, 55926, 'Plata', 'https://example.com/image2.jpg')
    ];

    component.calculateMarcaCounts();
    fixture.detectChanges();

    const brandCountItems = debug.queryAll(By.css('.brand-count-item'));
    expect(brandCountItems.length).toBe(1);
    expect(brandCountItems[0].nativeElement.textContent).toContain('Total Renault: 2');
  });

  it('should handle empty vehicle list', () => {
    component.vehiculos = [];
    component.calculateMarcaCounts();

    expect(component.marcaCounts.length).toBe(0);
  });
});
