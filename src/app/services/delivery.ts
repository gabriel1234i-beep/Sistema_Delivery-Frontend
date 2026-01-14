import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Comercio, CrearPedidoCompraDto, CrearPedidoEnvioDto } from '../models/PedidoModels';
import { PedidoDetallado } from '../models/PedidoModels'; 


@Injectable({
  providedIn: 'root',
})
export class Delivery {
  private apiUrl = 'https://localhost:7001/api'; 

  constructor(private http: HttpClient) { }

  // Obtener lista de restaurantes
  getComercios(): Observable<Comercio[]> {
    return this.http.get<Comercio[]>(`${this.apiUrl}/Comercio`);
  }

  getPedidoPorId(id: number): Observable<PedidoDetallado> {
  return this.http.get<PedidoDetallado>(`${this.apiUrl}/Pedido/${id}`);
  }

  // Enviar el pedido
  crearPedidoCompra(dto: CrearPedidoCompraDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/Pedido/compra`, dto);
  }

  // Enviar el pedido de Envio
  crearPedidoEnvio(dto: CrearPedidoEnvioDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/Pedido/envio`, dto);
  }
}
