export interface Cliente {
  id: number;
  nombre: string;
  apellido: string;
  telefono: string;
  direccion: string;
}

export interface Mascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string;
  edad: number;
  sexo: 'M' | 'H';
  cliente_id: number;
}

export interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  correo: string;
  rol_nombre: string;
  contrasena: string;
}

export interface Cita {
  id: number;
  fechaCita: string;
  horaCita: string;
  estado: string;
  mascota_id: number;
  usuario_id: number;
}

export interface Consulta {
  id: number;
  motivo: string;
  diagnostico: string;
  observaciones: string;
  costo: number;
  cita_id: number;
  usuario_id: number;
}

export interface Factura {
  id: number;
  fechaEmision: string;
  total: number;
  estadoPago: string;
  usuario_id: number;
}

export interface Pago {
  id: number;
  metodoPago: string;
  monto: number;
  fechaPago: string;
  estadoPago: string;
  factura_id: number;
}

export const mockData = {
  clientes: [
    {
      id: 1,
      nombre: 'Elena Garcés',
      apellido: 'Rojas',
      telefono: '555-1234',
      direccion: 'Calle Falsa 123, La Paz',
    },
    {
      id: 2,
      nombre: 'Roberto',
      apellido: 'Vargas',
      telefono: '555-5678',
      direccion: 'Av. Illimani 45, El Alto',
    },
  ],
  mascotas: [
    {
      id: 101,
      nombre: 'Luna',
      especie: 'Perro',
      raza: 'Labrador',
      edad: 3,
      sexo: 'H',
      cliente_id: 1,
    },
    {
      id: 102,
      nombre: 'Misifú',
      especie: 'Gato',
      raza: 'Siamés',
      edad: 4,
      sexo: 'M',
      cliente_id: 2,
    },
    {
      id: 103,
      nombre: 'Coco',
      especie: 'Pájaro',
      raza: 'Cacatúa',
      edad: 2,
      sexo: 'H',
      cliente_id: 1,
    },
  ],
  usuarios: [
    {
      id: 304,
      nombre: 'Fredo',
      apellido: 'Galarza',
      correo: 'Fredo@veterinaria.com',
      rol_nombre: 'Cliente',
      contrasena: 'Fredol123',
    },
    {
      id: 301,
      nombre: 'Dra. Ariel',
      apellido: 'Hanson',
      correo: 'Ariel@veterinaria.com',
      rol_nombre: 'Veterinario',
      contrasena: 'Ariel123',
    },
    {
      id: 302,
      nombre: 'admin',
      apellido: 'admin',
      correo: 'admin@veterinaria.com',
      rol_nombre: 'Administrador',
      contrasena: 'admin123',
    },
    {
      id: 303,
      nombre: 'Egon',
      apellido: 'Stetmann',
      correo: 'Egon@veterinaria.com',
      rol_nombre: 'Secretaria',
      contrasena: 'Egon123',
    },
  ],
  citas: [
    {
      id: 501,
      fechaCita: '2025-11-05',
      horaCita: '10:00',
      estado: 'Agendada',
      mascota_id: 101,
      usuario_id: 301,
    },
    {
      id: 502,
      fechaCita: '2025-11-05',
      horaCita: '14:30',
      estado: 'Completada',
      mascota_id: 102,
      usuario_id: 302,
    },
  ],
  consultas: [
    {
      id: 601,
      motivo: 'Vacunación y chequeo',
      diagnostico: 'Saludable. Aplicada vacuna DHP.',
      observaciones: 'La mascota reaccionó bien al tratamiento.',
      costo: 50.0,
      cita_id: 501,
      usuario_id: 301,
    },
  ],
  facturas: [
    {
      id: 701,
      fechaEmision: '2025-11-05',
      total: 50.0,
      estadoPago: 'Pendiente',
      usuario_id: 302,
    },
  ],
  pagos: [
    {
      id: 801,
      metodoPago: 'Efectivo',
      monto: 50.0,
      fechaPago: '2025-11-05',
      estadoPago: 'Pagado',
      factura_id: 701,
    },
  ],
};
export const {
  clientes,
  mascotas,
  usuarios,
  citas,
  consultas,
  facturas,
  pagos,
} = mockData;
