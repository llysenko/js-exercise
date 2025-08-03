import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

function Card({ children }: Props) {
  return <div className="rounded-md bg-white px-6 py-4 shadow-sm">{children}</div>;
}

export default Card;
