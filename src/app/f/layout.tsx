import Logo from "@/components/logo";

export default function PublicFormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen items-center bg-muted/30">
      <main className="w-full flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
        {children}
      </main>
      <footer className="py-8 text-center text-sm text-muted-foreground">
        Un producto de <a href="#" className="underline hover:text-foreground">GORE Forms</a>
      </footer>
    </div>
  );
}
