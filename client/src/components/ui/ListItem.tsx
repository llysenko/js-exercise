import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

function ListItem({ children }: Props) {
  return <li className="py-1">{children}</li>;
}

export default ListItem;
