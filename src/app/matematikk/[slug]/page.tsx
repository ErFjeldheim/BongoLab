import { notFound } from "next/navigation";
import { MATH_MODULES, getMathModuleBySlug } from "@/data/mathModules";
import { ModuleDetailView } from "@/components/ModuleDetailView";

export function generateStaticParams() {
  return MATH_MODULES.map((m) => ({ slug: m.slug }));
}

export default async function MathModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = getMathModuleBySlug(slug);
  if (!mod) notFound();

  const index = MATH_MODULES.findIndex((m) => m.slug === slug);
  const prevModule = index > 0 ? MATH_MODULES[index - 1] : undefined;
  const nextModule = index < MATH_MODULES.length - 1 ? MATH_MODULES[index + 1] : undefined;

  return <ModuleDetailView module={mod} prevModule={prevModule} nextModule={nextModule} />;
}
