const DB_PREFIX = 'participacion-carrizal-demo-table:';
const FILE_PREFIX = 'participacion-carrizal-demo-file:';
const memoryTables = new Map();
let activeDemoUser = null;

const seedRows = {
  perfil_usuario: [
    { id_usuario: 'demo-admin', id_rol: 1, nombre: 'Alex', apellido: 'Administrador', email: 'admin@demo.carrizal.gov.ve', activo: true },
    { id_usuario: 'demo-superadmin', id_rol: 1, nombre: 'Sofía', apellido: 'Sistema', email: 'superadmin@demo.carrizal.gov.ve', activo: true },
    { id_usuario: 'demo-alcaldesa', id_rol: 2, nombre: 'Camila', apellido: 'Alcaldesa', email: 'alcaldesa@demo.carrizal.gov.ve', activo: true },
    { id_usuario: 'demo-secretario', id_rol: 3, nombre: 'Samuel', apellido: 'Secretario', email: 'secretario@demo.carrizal.gov.ve', activo: true },
    { id_usuario: 'demo-vocero-cc', id_rol: 11, nombre: 'Carlos', apellido: 'Vocero', email: 'vocero.consejo@demo.carrizal.gov.ve', activo: true },
    { id_usuario: 'demo-vocero-c', id_rol: 9, nombre: 'Claudia', apellido: 'Comuna', email: 'vocero.comuna@demo.carrizal.gov.ve', activo: true },
    { id_usuario: 'demo-sala', id_rol: 8, nombre: 'Salvador', apellido: 'Sala', email: 'sala@demo.carrizal.gov.ve', activo: true },
    { id_usuario: 'demo-planificacion', id_rol: 5, nombre: 'Patricia', apellido: 'Planificación', email: 'planificacion@demo.carrizal.gov.ve', activo: true },
    { id_usuario: 'demo-digitalizacion', id_rol: 6, nombre: 'Diego', apellido: 'Digitalización', email: 'digitalizacion@demo.carrizal.gov.ve', activo: true },
    { id_usuario: 'demo-direcomunas', id_rol: 7, nombre: 'Daniela', apellido: 'Comunas', email: 'direcomunas@demo.carrizal.gov.ve', activo: true },
    { id_usuario: 'demo-adultomayor', id_rol: 4, nombre: 'Andrea', apellido: 'Adulto Mayor', email: 'adultomayor@demo.carrizal.gov.ve', activo: true },
  ],
  rol_usuario: [
    { id_rol: 1, nombre_rol: 'admin', ambito: 'Global' },
    { id_rol: 2, nombre_rol: 'alcaldesa', ambito: 'Municipal' },
    { id_rol: 3, nombre_rol: 'secretario', ambito: 'Municipal' },
    { id_rol: 4, nombre_rol: 'adultomayor', ambito: 'Municipal' },
    { id_rol: 5, nombre_rol: 'planificacion', ambito: 'Municipal' },
    { id_rol: 6, nombre_rol: 'digitalizacion', ambito: 'Municipal' },
    { id_rol: 7, nombre_rol: 'direcomunas', ambito: 'Municipal' },
    { id_rol: 8, nombre_rol: 'coordinador_s', ambito: 'Sala de autogobierno' },
    { id_rol: 9, nombre_rol: 'vocero_c', ambito: 'Comunal' },
    { id_rol: 11, nombre_rol: 'vocero_cc', ambito: 'Consejo comunal' },
  ],
  datos_comuna: [
    { id_comuna: 1, id_usuario: 'demo-vocero-c', nombre_comuna: 'Comuna Demo', activo: true, rif: 'J-00000000-0' },
  ],
  datos_consejo_comunal: [
    { id_consejo: 101, id_usuario: 'demo-vocero-cc', nombre_consejo: 'Consejo Comunal Demo', id_comuna: 1, id_sector: 1, activo: true },
  ],
  datos_sala_autogobierno: [
    { id_sala: 1, id_sala_autogobierno: 1, id_usuario: 'demo-sala', nombre_sala: 'Sala de Autogobierno Demo', id_comuna: 1, activo: true },
  ],
  sectores: [{ id_sector: 1, id_datos_comuna: 1, nombre_sector: 'Sector Demo', activo: true }],
  proyectos: [
    { id_proyecto: 1, id_consejo: 101, nombre_proyecto: 'Mejoras de espacios comunitarios', estado: 'En ejecución', created_at: '2026-01-15T12:00:00.000Z' },
  ],
  nudos_criticos: [
    { id_nudo: 1, id_consejo: 101, nombre: 'Mejora de servicios comunitarios', estado: 'En seguimiento', created_at: '2026-01-20T12:00:00.000Z' },
  ],
  asambleas: [
    { id_asamblea: 1, id_consejo: 101, nombre: 'Asamblea comunitaria demo', fecha: '2026-02-15', created_at: '2026-01-10T12:00:00.000Z' },
  ],
  voceros: [{ id_vocero: 1, id_consejo: 101, nombre: 'Carlos Vocero', activo: true }],
  censo_fichas: [],
  censo_familiares: [],
  notificaciones: [],
  notificaciones_usuario: [],
  respaldos_db: [],
};

const readStored = (key, fallback) => {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    console.error(`No se pudieron leer datos locales de ${key}:`, error);
    return fallback;
  }
  if (operator === 'contains') {
    return Array.isArray(actual) ? value.every((item) => actual.includes(item)) : false;
  }
};

const writeStored = (key, value) => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`No se pudieron guardar datos locales de ${key}:`, error);
    throw error;
  }
};

const getRows = (table) => {
  const key = `${DB_PREFIX}${table}`;
  if (typeof window !== 'undefined') return readStored(key, seedRows[table] || []);
  if (!memoryTables.has(table)) memoryTables.set(table, seedRows[table] || []);
  return memoryTables.get(table);
};

const setRows = (table, rows) => {
  if (typeof window === 'undefined') memoryTables.set(table, rows);
  else writeStored(`${DB_PREFIX}${table}`, rows);
};

const matches = (row, filters) => filters.every(({ column, operator, value }) => {
  const actual = row?.[column];
  if (operator === 'eq') return actual === value || String(actual) === String(value);
  if (operator === 'neq') return actual !== value && String(actual) !== String(value);
  if (operator === 'in') return value.some((candidate) => String(candidate) === String(actual));
  if (operator === 'is') return actual === value;
  if (operator === 'gt') return actual > value;
  if (operator === 'gte') return actual >= value;
  if (operator === 'lt') return actual < value;
  if (operator === 'lte') return actual <= value;
  if (operator === 'like' || operator === 'ilike') {
    const needle = String(value).replaceAll('%', '').toLowerCase();
    return String(actual ?? '').toLowerCase().includes(needle);
  }
  return true;
});

const project = (row, columns) => {
  if (!columns || columns === '*' || columns.includes('(')) return { ...row };
  const projected = {};
  for (const expression of columns.split(',')) {
    const column = expression.trim().split(':').at(-1)?.trim();
    if (column && Object.hasOwn(row, column)) projected[column] = row[column];
  }
  return projected;
};

class LocalQuery {
  constructor(table) {
    this.table = table;
    this.action = 'select';
    this.columns = '*';
    this.payload = [];
    this.filters = [];
    this.orders = [];
    this.maxRows = null;
    this.rangeStart = null;
    this.rangeEnd = null;
    this.singleMode = '';
    this.returning = false;
    this.countMode = false;
  }

  select(columns = '*', options = {}) {
    this.columns = columns;
    this.returning = this.action !== 'select';
    this.countMode = options.count === 'exact';
    return this;
  }
  contains(column, value) {
    this.filters.push({ column, operator: 'contains', value });
    return this;
  }
  or() { return this; }

  insert(rows) { this.action = 'insert'; this.payload = Array.isArray(rows) ? rows : [rows]; return this; }
  upsert(rows) { this.action = 'upsert'; this.payload = Array.isArray(rows) ? rows : [rows]; return this; }
  update(row) { this.action = 'update'; this.payload = row; return this; }
  delete() { this.action = 'delete'; return this; }
  eq(column, value) { this.filters.push({ column, operator: 'eq', value }); return this; }
  neq(column, value) { this.filters.push({ column, operator: 'neq', value }); return this; }
  in(column, value) { this.filters.push({ column, operator: 'in', value }); return this; }
  is(column, value) { this.filters.push({ column, operator: 'is', value }); return this; }
  gt(column, value) { this.filters.push({ column, operator: 'gt', value }); return this; }
  gte(column, value) { this.filters.push({ column, operator: 'gte', value }); return this; }
  lt(column, value) { this.filters.push({ column, operator: 'lt', value }); return this; }
  lte(column, value) { this.filters.push({ column, operator: 'lte', value }); return this; }
  like(column, value) { this.filters.push({ column, operator: 'like', value }); return this; }
  ilike(column, value) { this.filters.push({ column, operator: 'ilike', value }); return this; }
  match(values) { Object.entries(values).forEach(([key, value]) => this.eq(key, value)); return this; }
  not(column, operator, value) {
    if (operator === 'is' && value === null) this.filters.push({ column, operator: 'neq', value: null });
    return this;
  }
  filter(column, operator, value) {
    const normalized = operator === 'eq' ? 'eq' : operator === 'neq' ? 'neq' : operator;
    this.filters.push({ column, operator: normalized, value });
    return this;
  }
  order(column, options = {}) { this.orders.push({ column, ascending: options.ascending !== false }); return this; }
  limit(count) { this.maxRows = count; return this; }
  range(from, to) { this.rangeStart = from; this.rangeEnd = to; return this; }
  single() { this.singleMode = 'single'; return this; }
  maybeSingle() { this.singleMode = 'maybe'; return this; }
  csv() { return this; }
  throwOnError() { return this; }
  abortSignal() { return this; }

  async execute() {
    let rows = getRows(this.table).map((row) => ({ ...row }));
    let changed = [];
    if (this.action === 'insert') {
      changed = this.payload.map((row) => ({ id: row.id ?? Date.now() + Math.random(), ...row, created_at: row.created_at || new Date().toISOString() }));
      rows = [...rows, ...changed];
    } else if (this.action === 'upsert') {
      changed = this.payload.map((row) => {
        const index = rows.findIndex((candidate) => this.filters.length ? matches(candidate, this.filters) : candidate.id === row.id);
        if (index < 0) { const created = { id: row.id ?? Date.now() + Math.random(), ...row }; rows.push(created); return created; }
        rows[index] = { ...rows[index], ...row };
        return rows[index];
      });
    } else if (this.action === 'update') {
      rows = rows.map((row) => {
        if (!matches(row, this.filters)) return row;
        const updated = { ...row, ...this.payload };
        changed.push(updated);
        return updated;
      });
    } else if (this.action === 'delete') {
      rows = rows.filter((row) => {
        if (matches(row, this.filters)) { changed.push(row); return false; }
        return true;
      });
    }

    if (this.action !== 'select') setRows(this.table, rows);
    let resultRows = (this.action === 'select' ? rows.filter((row) => matches(row, this.filters)) : changed);
    const count = resultRows.length;
    for (const order of this.orders) {
      resultRows.sort((left, right) => {
        const a = left?.[order.column];
        const b = right?.[order.column];
        const result = a == null ? (b == null ? 0 : -1) : b == null ? 1 : a > b ? 1 : a < b ? -1 : 0;
        return order.ascending ? result : -result;
      });
    }
    if (this.rangeStart !== null) resultRows = resultRows.slice(this.rangeStart, (this.rangeEnd ?? this.rangeStart) + 1);
    if (this.maxRows !== null) resultRows = resultRows.slice(0, this.maxRows);
    resultRows = resultRows.map((row) => project(row, this.columns));
    if (this.singleMode === 'single') return { data: resultRows[0] || null, error: resultRows.length === 1 ? null : new Error('Se esperaba exactamente un registro demo.'), count: this.countMode ? count : null };
    if (this.singleMode === 'maybe') return { data: resultRows[0] || null, error: null, count: this.countMode ? count : null };
    return { data: resultRows, error: null, count: this.countMode ? count : null };
  }

  then(resolve, reject) { return this.execute().then(resolve, reject); }
}

const fileKey = (bucket, path) => `${FILE_PREFIX}${bucket}:${path}`;
const storage = {
  from(bucket) {
    return {
      async upload(path, file) {
        const contents = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(reader.error || new Error('No se pudo leer el archivo local.'));
          reader.readAsDataURL(file);
        });
        writeStored(fileKey(bucket, path), { contents, name: file.name, size: file.size, type: file.type });
        return { data: { path }, error: null };
      },
      async download(path) {
        const saved = readStored(fileKey(bucket, path), null);
        if (!saved) return { data: null, error: new Error('Archivo demo no encontrado.') };
        const response = await fetch(saved.contents);
        return { data: await response.blob(), error: null };
      },
      async remove(paths) {
        for (const path of paths) window.localStorage.removeItem(fileKey(bucket, path));
        return { data: paths.map((name) => ({ name })), error: null };
      },
      async list(prefix = '') {
        const entries = [];
        for (let index = 0; index < window.localStorage.length; index += 1) {
          const key = window.localStorage.key(index);
          if (!key?.startsWith(`${FILE_PREFIX}${bucket}:${prefix}`)) continue;
          const path = key.slice(`${FILE_PREFIX}${bucket}:`.length);
          const saved = readStored(key, {});
          entries.push({ name: path.split('/').at(-1), id: path, metadata: { size: saved.size, mimetype: saved.type } });
        }
        return { data: entries, error: null };
      },
      async createSignedUrl(path) {
        const saved = readStored(fileKey(bucket, path), null);
        return saved
          ? { data: { signedUrl: saved.contents }, error: null }
          : { data: null, error: new Error('Archivo demo no encontrado.') };
      },
      getPublicUrl(path) {
        const saved = readStored(fileKey(bucket, path), null);
        return { data: { publicUrl: saved?.contents || '' } };
      },
    };
  },
  async listBuckets() {
    const names = new Set();
    if (typeof window !== 'undefined') {
      for (let index = 0; index < window.localStorage.length; index += 1) {
        const key = window.localStorage.key(index);
        if (key?.startsWith(FILE_PREFIX)) names.add(key.slice(FILE_PREFIX.length).split(':')[0]);
      }
    }
    return { data: [...names].map((name) => ({ name })), error: null };
  },
};

const channels = new Set();
const demoClient = {
  from: (table) => new LocalQuery(table),
  storage,
  auth: {
    setDemoUser(user) { activeDemoUser = user; },
    async getSession() {
      return {
        data: {
          session: activeDemoUser
            ? { user: activeDemoUser, access_token: 'demo-local', refresh_token: 'demo-local' }
            : null,
        },
        error: null,
      };
    },
    async getUser() { return { data: { user: activeDemoUser }, error: null }; },
    async refreshSession() { return this.getSession(); },
    async signOut() { activeDemoUser = null; return { error: null }; },
    async signInWithPassword() { return { data: { user: activeDemoUser }, error: activeDemoUser ? null : new Error('Use las cuentas demo disponibles.') }; },
    async signUp() { return { data: { user: null }, error: new Error('El registro está deshabilitado en modo demo.') }; },
    async updateUser() { return { data: { user: activeDemoUser }, error: new Error('La edición de credenciales está deshabilitada en modo demo.') }; },
    async resetPasswordForEmail() { return { error: new Error('La recuperación por correo no está disponible en modo demo.') }; },
  },
  functions: {
    async invoke(name, options = {}) {
      if (name !== 'validate-user') {
        return { data: null, error: new Error('Esta acción no está disponible en el modo demo local.') };
      }
      const { userId, action } = options.body || {};
      const { error } = await demoClient.from('perfil_usuario')
        .update({ activo: action === 'aprobar' })
        .eq('id_usuario', userId);
      if (error) return { data: null, error };
      return { data: { message: action === 'aprobar' ? 'Usuario activado en los datos locales de demo.' : 'Solicitud rechazada en los datos locales de demo.' }, error: null };
    },
  },
  channel(name) {
    const channel = { name, on() { return channel; }, subscribe() { channels.add(channel); return channel; } };
    return channel;
  },
  removeChannel(channel) { channels.delete(channel); return Promise.resolve('ok'); },
};

export { demoClient };
