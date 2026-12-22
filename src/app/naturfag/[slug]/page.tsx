import { notFound } from "next/navigation";
import { SCIENCE_MODULES, getScienceModuleBySlug } from "@/data/scienceModules";
import { ModuleDetailView } from "@/components/ModuleDetailView";

export function generateStaticParams() {
  return SCIENCE_MODULES.map((m) => ({ slug: m.slug }));
}

export default async function ScienceModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = getScienceModuleBySlug(slug);
  if (!mod) notFound();

  const index = SCIENCE_MODULES.findIndex((m) => m.slug === slug);
  const prevModule = index > 0 ? SCIENCE_MODULES[index - 1] : undefined;
  const nextModule = index < SCIENCE_MODULES.length - 1 ? SCIENCE_MODULES[index + 1] : undefined;

  return <ModuleDetailView module={mod} prevModule={prevModule} nextModule={nextModule} />;
}
