import { type LucideIcon } from "lucide-react";

export function DifferentialCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-start rounded-2xl bg-white p-7 ring-1 ring-warm-200 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sante-deep/10">
      <span className="flex size-11 items-center justify-center rounded-full bg-sante-deep text-white">
        <Icon className="size-5" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-base font-semibold text-sante-deep">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-warm-500">{description}</p>
    </div>
  );
}
