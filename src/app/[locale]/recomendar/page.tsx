import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { RecommendForm } from '@/features/recommend/recommend-form';

/** TEMPORAL: página para que el equipo deje su recomendación. No se indexa. */
export const metadata: Metadata = {
  title: 'Recomienda a Alejandro (GAGA)',
  robots: { index: false, follow: false },
};

export default function RecommendPage(): ReactNode {
  return (
    <main className="mx-auto max-w-2xl px-5 pt-10 pb-20 sm:pt-16">
      <Link
        href="/"
        className="text-ink-soft hover:text-ink mb-10 inline-flex min-h-11 items-center gap-2 text-sm font-medium"
      >
        <span aria-hidden="true">←</span> Ver el portafolio de Alejandro
      </Link>
      <p className="eyebrow">Recomendaciones</p>
      <h1 className="text-ink mt-3 text-3xl font-medium sm:text-4xl">
        ¿Trabajaste conmigo? <em className="font-normal">Cuéntalo.</em>
      </h1>
      <p className="text-ink-soft mt-4 leading-relaxed">
        Soy Alejandro García Gallardo (GAGA). Si fuimos equipo, me ayudaría mucho tu calificación y
        unas líneas sobre cómo fue trabajar juntos. No necesitas crear cuenta; tu recomendación me
        llega directo y, con tu permiso, la usaré en mi portafolio.
      </p>
      <RecommendForm />
    </main>
  );
}
