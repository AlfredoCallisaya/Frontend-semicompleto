export interface Cliente {
  idCliente: number;
  nombres: string;
  apellidos: string;
  telefono?: string;
  direccion?: string;
  correo?: string;
}

export interface Mascota {
  idMascota: number;
  idCliente: number;
  nombreMascota: string;
  especie?: string;
  raza?: string;
  edad?: number;
  sexo?: string;
}

export interface Cita {
  idCita: number;
  fechaCita: string;
  horaCita: string; 
  estado?: string;
  idCliente: number;
  idMascota: number;
  motivo?: string;
}

export interface Consulta {
  idConsulta: number;
  motivo: string;
  diagnostico?: string;
  observaciones?: string;
  costo?: number;
  estado?: string;
  idCita?: number;
  idMascota?: number;
  idUsuario?: number;
}

export interface Producto {
  idProducto: number;
  nombreProducto: string;
  stock: number;
  precioCompra?: number;
  precioVenta?: number;
  idProveedor?: number;
  idCategoria?: number;
}

export interface Factura {
  idFactura: number;
  fechaEmision: string;
  idCliente?: number;
  idConsulta?: number;
  total: number;
  estadoPago?: string;
  idUsuario?: number;
}
