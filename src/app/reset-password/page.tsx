import Link from 'next/link';

export default function ResetPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
      <section className="max-w-lg rounded-2xl bg-white p-8 text-center shadow-xl">
        <h1 className="text-2xl font-bold text-slate-900">Cambio de contraseña no disponible</h1>
        <p className="mt-3 text-slate-600">
          Este modo de demostración utiliza credenciales compartidas de solo prueba.
        </p>
        <Link href="/login" className="mt-6 inline-flex rounded-xl bg-brand-primary px-5 py-3 font-bold text-white">
          Volver al inicio de sesión
        </Link>
      </section>
    </main>
  );
}
