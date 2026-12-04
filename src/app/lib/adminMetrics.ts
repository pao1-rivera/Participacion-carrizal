import { DEMO_ACCOUNTS } from './demoAccounts';
import { demoClient } from './demoClient';

export interface AdminMetrics {
  totalUsers: number;
  activeUsers: number;
  pendingUsers: number;
  alertsCount: number;
  storageUsed: number;
  storageLimit: number;
  databaseSize: number;
  totalRows: number;
}

export async function fetchAdminMetrics(): Promise<AdminMetrics> {
  const tables = [
    'proyectos',
    'proyectos_comuna',
    'nudos_criticos',
    'nudos_criticos_comuna',
    'asambleas',
    'asambleas_comuna',
    'censo_fichas',
    'voceros',
  ];
  const counts = await Promise.all(
    tables.map(async (table) => {
      const { count, error } = await demoClient.from(table).select('*', { count: 'exact', head: true });
      if (error) throw error;
      return count || 0;
    }),
  );
  const storageUsed = typeof window === 'undefined'
    ? 0
    : new Blob([JSON.stringify(window.localStorage)]).size;

  return {
    totalUsers: DEMO_ACCOUNTS.length,
    activeUsers: DEMO_ACCOUNTS.length,
    pendingUsers: 0,
    alertsCount: 0,
    storageUsed,
    storageLimit: 5 * 1024 * 1024,
    databaseSize: storageUsed,
    totalRows: counts.reduce((total, count) => total + count, 0),
  };
}
