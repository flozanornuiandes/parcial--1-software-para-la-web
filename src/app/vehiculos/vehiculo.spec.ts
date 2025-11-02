import { Vehiculo } from './vehiculo';
import { faker } from '@faker-js/faker';

describe('Vehiculo', () => {
  it('should create an instance', () => {
    const vehiculo = new Vehiculo(
      faker.number.int({ min: 1, max: 1000 }),
      faker.vehicle.manufacturer(),
      faker.vehicle.model(),
      faker.vehicle.type(),
      faker.number.int({ min: 2000, max: 2024 }),
      faker.number.int({ min: 0, max: 200000 }),
      faker.vehicle.color(),
      faker.image.url()
    );
    expect(vehiculo).toBeTruthy();
  });
});
