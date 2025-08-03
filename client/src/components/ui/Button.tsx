import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  disabled?: boolean;
  handleClick: () => void;
};

function Button({ children, disabled = false, handleClick }: Props) {
  return (
    <button
      className="cursor-pointer rounded-md border-1 border-gray-400 px-12 py-0.5 transition duration-150 ease-in-out hover:bg-gray-100 disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500"
      disabled={disabled}
      onClick={handleClick}>
      {children}
    </button>
  );
}

export default Button;
