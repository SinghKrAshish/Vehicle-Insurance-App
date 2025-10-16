import { Vehicle } from './vehicle.model';

export interface Policy extends Vehicle {
  // Essentially same as Vehicle, but here if you want to separate
  // insurance logic from the vehicle entity
}
