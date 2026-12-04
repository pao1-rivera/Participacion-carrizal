import { Role } from '@/types';

export interface DemoAccount {
  email: string;
  password: string;
  role: Role;
  nombre: string;
  apellido: string;
  id: string;
  cedula: string;
  telefono: string;
  nombreSala?: string;
  nombreComuna?: string;
  nombreConsejo?: string;
  id_consejo?: number;
}

export const DEMO_PASSWORD = 'Demo2026!';

export const DEMO_ACCOUNTS: DemoAccount[] = [
  { email: 'admin@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'admin', nombre: 'Alex', apellido: 'Administrador', id: 'demo-admin', cedula: 'V-10000001', telefono: '04140000001' },
  { email: 'superadmin@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'super_admin', nombre: 'Sofía', apellido: 'Sistema', id: 'demo-superadmin', cedula: 'V-10000002', telefono: '04140000002' },
  { email: 'alcaldesa@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'alcaldesa', nombre: 'Camila', apellido: 'Alcaldesa', id: 'demo-alcaldesa', cedula: 'V-10000003', telefono: '04140000003' },
  { email: 'secretario@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'secretario', nombre: 'Samuel', apellido: 'Secretario', id: 'demo-secretario', cedula: 'V-10000004', telefono: '04140000004' },
  { email: 'vocero.consejo@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'vocero_cc', nombre: 'Carlos', apellido: 'Vocero', id: 'demo-vocero-cc', cedula: 'V-10000005', telefono: '04140000005', nombreConsejo: 'Consejo Comunal Demo', id_consejo: 101 },
  { email: 'vocero.comuna@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'vocero_c', nombre: 'Claudia', apellido: 'Comuna', id: 'demo-vocero-c', cedula: 'V-10000006', telefono: '04140000006', nombreComuna: 'Comuna Demo', id_consejo: 1 },
  { email: 'sala@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'coordinador_s', nombre: 'Salvador', apellido: 'Sala', id: 'demo-sala', cedula: 'V-10000007', telefono: '04140000007', nombreSala: 'Sala de Autogobierno Demo', id_consejo: 1 },
  { email: 'planificacion@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'planificacion', nombre: 'Patricia', apellido: 'Planificación', id: 'demo-planificacion', cedula: 'V-10000008', telefono: '04140000008' },
  { email: 'digitalizacion@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'digitalizacion', nombre: 'Diego', apellido: 'Digitalización', id: 'demo-digitalizacion', cedula: 'V-10000009', telefono: '04140000009' },
  { email: 'direcomunas@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'direcomunas', nombre: 'Daniela', apellido: 'Comunas', id: 'demo-direcomunas', cedula: 'V-10000010', telefono: '04140000010' },
  { email: 'adultomayor@demo.carrizal.gov.ve', password: DEMO_PASSWORD, role: 'adultomayor', nombre: 'Andrea', apellido: 'Adulto Mayor', id: 'demo-adultomayor', cedula: 'V-10000011', telefono: '04140000011' },
];
