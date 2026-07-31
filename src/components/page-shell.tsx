import { cn } from "@/lib/utils";

export function PageHeader({ title, subtitle, badge, className }: { title: string; subtitle?: string; badge?: string; className?: string }) {
  return (
    <div className={cn("text-center py-20", className)}>
      {badge && <p className="text-sm font-bold uppercase tracking-[0.2em] text-primary/50 mb-4">{badge}</p>}
      <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      {subtitle && <p className="mt-4 text-lg text-foreground/70 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  );
}

export function GradientCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-violet-100/50 bg-gradient-to-b from-white to-violet-50/20 p-8", className)}>
      {children}
    </div>
  );
}

export function SectionWrapper({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={cn("px-4 py-28 sm:px-6 lg:px-8", className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}
