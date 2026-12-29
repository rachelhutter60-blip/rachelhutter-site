import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chapter audio — Rachel Hutter',
  description: 'A chapter audio from Running Your Career: Trail Markers to Your Dream.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ListenLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
