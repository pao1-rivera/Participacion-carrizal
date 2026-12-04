interface DemoQueryResult<Row> {
  data: any[];
  error: any;
  count: number | null;
}

interface DemoSingleResult<Row> {
  data: any;
  error: any;
  count: number | null;
}

interface DemoQuery<Row = any> extends PromiseLike<DemoQueryResult<Row>> {
  select(columns?: string, options?: Record<string, unknown>): DemoQuery<Row>;
  insert(rows: Row | Row[]): DemoQuery<Row>;
  upsert(rows: Row | Row[]): DemoQuery<Row>;
  update(row: Partial<Row>): DemoQuery<Row>;
  delete(): DemoQuery<Row>;
  eq(column: string, value: unknown): DemoQuery<Row>;
  neq(column: string, value: unknown): DemoQuery<Row>;
  in(column: string, values: unknown[]): DemoQuery<Row>;
  is(column: string, value: unknown): DemoQuery<Row>;
  gt(column: string, value: unknown): DemoQuery<Row>;
  gte(column: string, value: unknown): DemoQuery<Row>;
  lt(column: string, value: unknown): DemoQuery<Row>;
  lte(column: string, value: unknown): DemoQuery<Row>;
  like(column: string, value: string): DemoQuery<Row>;
  ilike(column: string, value: string): DemoQuery<Row>;
  match(values: Record<string, unknown>): DemoQuery<Row>;
  not(column: string, operator: string, value: unknown): DemoQuery<Row>;
  filter(column: string, operator: string, value: unknown): DemoQuery<Row>;
  contains(column: string, value: unknown): DemoQuery<Row>;
  or(filters: string): DemoQuery<Row>;
  order(column: string, options?: Record<string, unknown>): DemoQuery<Row>;
  limit(count: number): DemoQuery<Row>;
  range(from: number, to: number): DemoQuery<Row>;
  single(): Promise<DemoSingleResult<Row>>;
  maybeSingle(): Promise<DemoSingleResult<Row>>;
  csv(): DemoQuery<Row>;
  throwOnError(): DemoQuery<Row>;
  abortSignal(signal: AbortSignal): DemoQuery<Row>;
}

interface DemoClient {
  from<Row = any>(table: string): DemoQuery<Row>;
  storage: any;
  auth: any;
  functions: any;
  channel(name: string): any;
  removeChannel(channel: any): Promise<string>;
}

export const demoClient: DemoClient;
