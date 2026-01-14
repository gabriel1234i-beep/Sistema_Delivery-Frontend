import { Component, OnInit } from '@angular/core';
import { Delivery } from '../../services/delivery';
import { Router } from '@angular/router';
import { Comercio, CrearPedidoCompraDto } from '../../models/PedidoModels';

@Component({
  selector: 'app-pedir-comida',
  standalone: false,
  templateUrl: './pedir-comida.html',
  styleUrl: './pedir-comida.css',
})
export class PedirComida implements OnInit {

  listaComercios: Comercio[] = [];

  // Modelo de datos actualizado
  nombre: string = '';
  telefono: string = '';
  Idcomercio: string = ''; // El ID del comercio seleccionado
  detalleCompra: string = ''; // Antes "Producto"
  precioEstimado: number | null = null;
  
  // Datos de Ubicación
  latitud: number = 0;
  longitud: number = 0;
  direccion: string = '';
  referencia: string = '';

  constructor(private deliveryService: Delivery, private router: Router) { }

  volverHome(): void {
    this.router.navigate(['/']);
  }

  ngOnInit(): void {
    // Cargar la lista de Comercios desde la BD
    this.deliveryService.getComercios().subscribe({
      next: (data) => this.listaComercios = data,
      error: (err) => alert("Error al cargar comercios: " + err.message)
    });
  }

  // Función para simular que el GPS obtuvo la ubicación
  simularGPS(): void {
    // Generamos coordenadas aleatorias cercanas a La Paz (o tu ciudad) para variar
    // Base: -16.5000, -68.1193
    const randomLat = -16.5 + (Math.random() * 0.01);
    const randomLng = -68.1 + (Math.random() * 0.01);

    this.latitud = Number(randomLat.toFixed(4));
    this.longitud = Number(randomLng.toFixed(4));
    
    alert(`GPS Simulado: \nLat: ${this.latitud}\nLng: ${this.longitud}`);
  }

  enviarCompra(): void {
    if (!this.Idcomercio) {
      alert("Por favor selecciona un comercio.");
      return;
    }

    // Armamos el objeto tal cual lo pide el Backend (.NET)
    const dto: CrearPedidoCompraDto = {
      nombreCliente: this.nombre,
      telefonoCliente: this.telefono,
      Idcomercio: Number(this.Idcomercio),
      
      // Aquí van los datos del GPS y dirección manual
      ubicacionEntrega: {
        latitud: this.latitud,
        longitud: this.longitud,
        direccionTexto: this.direccion,
        referencia: this.referencia
      },
      
      productos: [
        {
          nombreProducto: this.detalleCompra,
          cantidad: 1, // Por defecto 1 para simplificar
          precioUnitario: Number(this.precioEstimado)
        }
      ]
    };

    // Enviamos al servicio
    this.deliveryService.crearPedidoCompra(dto).subscribe({
      next: (res) => {
        alert(`✅ Compra registrada con éxito.\nTotal calculado por el sistema: ${res.costoEnvio} Bs`);
        const id = res.id;
        this.router.navigate(['/tracking', id]);
      },
      error: (err) => {
        console.error(err);
        alert("❌ Error al realizar la compra: " + (err.error?.mensaje || err.message));
      }
    });
  }
}
