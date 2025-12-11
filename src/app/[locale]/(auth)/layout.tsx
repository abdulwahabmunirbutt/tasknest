import { setRequestLocale } from 'next-intl/server';

export default async function AuthLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4">
      <div className="w-full max-w-md bg-card rounded-3xl border shadow-sm p-8">
        {children}
      </div>
    </div>
  );
}
