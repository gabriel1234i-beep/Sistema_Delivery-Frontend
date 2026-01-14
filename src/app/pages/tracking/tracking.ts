import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Delivery } from '../../services/delivery';
import { PedidoDetallado } from '../../models/PedidoModels';

@Component({
  selector: 'app-tracking',
  standalone: false,
  templateUrl: './tracking.html',
  styleUrl: './tracking.css',
})
export class Tracking implements OnInit, OnDestroy{
    pedido: PedidoDetallado | null = null;
  intervalo: any; // Variable para guardar el timer

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private deliveryService: Delivery
  ) { }

  ngOnInit(): void {
    // 1. Obtener el ID de la URL (ej: /tracking/5)
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (id) {
      this.cargarDatos(id);
      
      // 2. POLLING: Ejecutar cada 3 segundos para ver cambios de estado
      this.intervalo = setInterval(() => {
        this.cargarDatos(id);
      }, 3000);
    }
  }

  ngOnDestroy(): void {
    // IMPORTANTE: Matar el timer cuando salimos de la pantalla para no consumir memoria
    if (this.intervalo) clearInterval(this.intervalo);
  }

  cargarDatos(id: number): void {
    console.log("⚡ Buscando pedido ID:", id); // LOG 1

    this.deliveryService.getPedidoPorId(id).subscribe({
      next: (res) => {
        console.log("✅ Datos recibidos del Backend:", res); // LOG 2
        this.pedido = res;
      },
      error: (err) => {
        console.error("❌ Error de conexión:", err); // LOG 3
        alert("Error cargando pedido: " + err.message);
      }
    });
  }

  volverHome(): void {
    this.router.navigate(['/']);
  }
}
