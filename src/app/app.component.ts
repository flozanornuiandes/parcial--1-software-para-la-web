import { Component } from '@angular/core';
import { ListarVehiculoComponent } from './vehiculos/listar-vehiculo/listar-vehiculo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListarVehiculoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'TuSegundazo.com';
}
