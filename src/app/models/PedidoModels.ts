// DTOs para enviar datos
export interface CrearPedidoCompraDto {
    nombreCliente: string;
    telefonoCliente: string;
    Idcomercio: number;
    ubicacionEntrega: UbicacionDto;
    productos: DetalleProductoDto[];
}

export interface UbicacionDto {
    latitud: number;
    longitud: number;
    direccionTexto: string;
    referencia: string;
}

export interface DetalleProductoDto {
    nombreProducto: string;
    cantidad: number;
    precioUnitario: number;
}

// Interfaz para recibir datos (Comercios)
export interface Comercio {
    id: number;
    nombre: string;
    categoria: string;
}

// ==========================================
// DTOs DE ENTRADA (Para enviar al Backend)
// ==========================================


// . Para Enviar Paquetes (ESTE ES EL QUE TE FALTABA)
export interface CrearPedidoEnvioDto {
    nombreCliente: string;
    telefonoCliente: string;
    descripcionPaquete: string;
    ubicacionRecojo: UbicacionDto;   // Punto A
    ubicacionEntrega: UbicacionDto;  // Punto B
}

export interface Comercio {
    id: number;
    nombre: string;
    categoria: string;
}

export interface PedidoResponse {
    id: number;
    estado: string;
    tipoServicio: string;
    totalPagar: number;
    costoEnvio: number;
    nombreCliente: string;
}

// Respuesta detallada para el Tracking
export interface PedidoDetallado {
    id: number;
    nombreCliente: string;
    estado: number; // 1: Pendiente, 2: Asignado, 3: EnCamino
    tipoServicio: number; // 1: Compra, 2: Envio
    
    // Datos de Compra
    comercio?: Comercio;
    detalles?: DetalleProductoDto[];
    totalProductos: number;
    
    // Datos de Envío
    descripcionPaquete?: string;
    ubicacionOrigen?: UbicacionDto;
    ubicacionDestino?: UbicacionDto;
    
    // Totales
    costoEnvio: number;
    totalGeneral: number;
}