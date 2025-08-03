import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
};

function List({ children }: Props) {
  return <ul className="my-4">{children}</ul>;
}

export default List;
