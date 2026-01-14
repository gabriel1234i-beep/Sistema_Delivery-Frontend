import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { PedirComida } from './pages/pedir-comida/pedir-comida';
import { Home } from './pages/home/home';
import { PedirEnvio } from './pages/pedir-envio/pedir-envio';
import { Tracking } from './pages/tracking/tracking';

@NgModule({
  declarations: [
    App,
    PedirComida,
    Home,
    PedirEnvio,
    Tracking
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
