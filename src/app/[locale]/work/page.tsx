import { notFound } from "next/navigation";

import { MoreWorkPage } from "@/app/_pages/work/more-work-page";
import { isPrefixedLocale, prefixedLocales } from "@/lib/i18n";
import { getMoreWorkMetadata } from "@/lib/metadata";

type LocalizedMoreWorkPageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return prefixedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalizedMoreWorkPageProps) {
  const { locale } = await params;
  if (!isPrefixedLocale(locale)) notFound();

  return getMoreWorkMetadata(locale);
}

export default async function LocalizedMoreWorkPage({ params }: LocalizedMoreWorkPageProps) {
  const { locale } = await params;
  if (!isPrefixedLocale(locale)) notFound();

  return <MoreWorkPage locale={locale} />;
}
