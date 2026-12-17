import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { DETAIL_PROGRAMS, getDetailProgram } from '@/data/program';
import { ProgramDetailView } from '@/components/programs/ProgramDetailView';

type Props = { params: Promise<{ slug: string }> }; // Next 14: params is a plain object

export function generateStaticParams() {
  return DETAIL_PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = getDetailProgram(slug);
  return { title: program ? `${program.title} | Beyond The School Wall` : 'Program not found' };
}

export default async function ProgramPage({ params }: Props) {
  const { slug } = await params;
  const program = getDetailProgram(slug);
  if (!program) notFound();
  return <ProgramDetailView program={program} />;
}