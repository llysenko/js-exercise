type Props = {
  error: string;
};

function ErrorPlaceholder({ error }: Props) {
  return <p className="text-center text-red-500">{error}</p>;
}

export default ErrorPlaceholder;
