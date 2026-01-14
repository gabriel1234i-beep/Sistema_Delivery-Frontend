import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Delivery } from '../../services/delivery';
import { CrearPedidoEnvioDto } from '../../models/PedidoModels';

@Component({
  selector: 'app-pedir-envio',
  standalone: false,
  templateUrl: './pedir-envio.html',
  styleUrl: './pedir-envio.css',
})
export class PedirEnvio {
    // 1. Datos del Cliente
  cliente = {
    nombre: '',
    telefono: ''
  };

  // 2. Datos del Paquete
  descripcionPaquete: string = '';

  // 3. Ubicación A (Recojo)
  recojo = {
    direccion: '',
    referencia: '',
    lat: 0,
    lng: 0
  };

  // 4. Ubicación B (Entrega)
  entrega = {
    direccion: '',
    referencia: '',
    lat: 0,
    lng: 0
  };

  constructor(private deliveryService: Delivery, private router: Router) { }

  // Función para volver al Home
  volverHome(): void {
    this.router.navigate(['/']);
  }

  // Simular GPS (Reutilizable para Recojo o Entrega)
  simularGPS(tipo: 'recojo' | 'entrega'): void {
    const lat = -16.5 + (Math.random() * 0.05); // Variación aleatoria
    const lng = -68.1 + (Math.random() * 0.05);

    if (tipo === 'recojo') {
      this.recojo.lat = Number(lat.toFixed(4));
      this.recojo.lng = Number(lng.toFixed(4));
      alert('📍 Ubicación de RECOJO detectada');
    } else {
      this.entrega.lat = Number(lat.toFixed(4));
      this.entrega.lng = Number(lng.toFixed(4));
      alert('📍 Ubicación de ENTREGA detectada');
    }
  }

  enviarPedido(): void {
    // Validaciones básicas
    if (!this.recojo.lat || !this.entrega.lat) {
      alert("Por favor usa el botón de GPS para obtener las coordenadas de ambos puntos.");
      return;
    }

    // Armar el DTO
    const dto: CrearPedidoEnvioDto = {
      nombreCliente: this.cliente.nombre,
      telefonoCliente: this.cliente.telefono,
      descripcionPaquete: this.descripcionPaquete,
      
      ubicacionRecojo: {
        latitud: this.recojo.lat,
        longitud: this.recojo.lng,
        direccionTexto: this.recojo.direccion,
        referencia: this.recojo.referencia
      },
      
      ubicacionEntrega: {
        latitud: this.entrega.lat,
        longitud: this.entrega.lng,
        direccionTexto: this.entrega.direccion,
        referencia: this.entrega.referencia
      }
    };

    // Llamar al servicio
    this.deliveryService.crearPedidoEnvio(dto).subscribe({
      next: (res) => {
        console.log("RESPUESTA DEL BACKEND:", res);
        alert(`📦 ¡Pedido de Envío Creado!\nCosto calculado por distancia: ${res.costoEnvio} Bs`);
        const id = res.id; 
        this.router.navigate(['/tracking', id]);
      },
      error: (err) => {
        console.error(err);
        alert("Error: " + (err.error?.mensaje || err.message));
      }
    });
  }
}
