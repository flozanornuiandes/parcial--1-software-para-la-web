import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehiculoService } from '../vehiculo.service';
import { Vehiculo } from '../vehiculo';

@Component({
  selector: 'app-listar-vehiculo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listar-vehiculo.component.html',
  styleUrl: './listar-vehiculo.component.css'
})
export class ListarVehiculoComponent implements OnInit {
  vehiculos: Vehiculo[] = [];
  marcaCounts: { marca: string, count: number }[] = [];

  constructor(private vehiculoService: VehiculoService) { }

  ngOnInit(): void {
    this.getVehiculos();
  }

  getVehiculos(): void {
    this.vehiculoService.getVehiculos().subscribe({
      next: (data) => {
        this.vehiculos = data;
        this.calculateMarcaCounts();
      },
      error: (error) => {
        console.error('Error fetching vehicles:', error);
      }
    });
  }

  calculateMarcaCounts(): void {
    const counts: { [key: string]: number } = {};

    this.vehiculos.forEach(vehiculo => {
      if (counts[vehiculo.marca]) {
        counts[vehiculo.marca]++;
      } else {
        counts[vehiculo.marca] = 1;
      }
    });

    this.marcaCounts = Object.keys(counts).map(marca => ({
      marca: marca,
      count: counts[marca]
    }));
  }
}
