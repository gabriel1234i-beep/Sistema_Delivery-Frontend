import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PedirComida } from './pages/pedir-comida/pedir-comida';
import { Home } from './pages/home/home';
import { PedirEnvio } from './pages/pedir-envio/pedir-envio';
import { Tracking } from './pages/tracking/tracking';

const routes: Routes = [
  // Ruta por defecto: Home
  { path: '', component: Home },
  
  // Ruta para Compras (Cambié el nombre en la URL para que sea más claro)
  { path: 'pedir-compra', component: PedirComida },
  
  // Ruta para Envíos
  { path: 'pedir-envio', component: PedirEnvio },

  // Ruta para Detalle Pedido
  { path: 'tracking/:id', component: Tracking },
  
  // Cualquier ruta desconocida redirige al home
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
