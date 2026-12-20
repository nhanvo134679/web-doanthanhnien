interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-r from-[#00529B] to-[#0077CC] px-4 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-sky-100 sm:text-base">{description}</p>
      </div>
    </section>
  );
}
