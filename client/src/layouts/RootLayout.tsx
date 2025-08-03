import type { ReactNode } from 'react';

function RootLayout({ children }: { children: ReactNode }) {
  return <div className="flex h-screen flex-col items-center justify-center bg-gray-200">{children}</div>;
}

export default RootLayout;
