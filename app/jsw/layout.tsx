import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Joseph School of Wisdom — 2027 Inaugural Cohort',
  description:
    "JSW is a new model of Christ-centred education raising people who can apprehend God's intentions and translate them into tangible, excellent results. Applications open 28 November – 14 December 2026. 15 places. Tuition-free.",
};

export default function JSWLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
