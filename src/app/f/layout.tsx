import Logo from "@/components/logo";

export default function PublicFormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center bg-gradient-to-br from-orange-100 to-amber-200 dark:from-neutral-900 dark:to-stone-950">
      <main className="w-full flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
        {children}
      </main>
      <footer className="py-8 w-full max-w-2xl mx-auto flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between text-sm text-muted-foreground px-4">
        <span>Formulario del GORE RM</span>
        <Logo width={140} height={32} />
      </footer>
    </div>
  );
}
