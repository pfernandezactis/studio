import { FormThemeProvider } from '@/context/form-theme-context';

export default function PublicFormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <FormThemeProvider>{children}</FormThemeProvider>;
}
