import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-gutter bg-background">
      <span className="material-symbols-outlined text-secondary text-[80px]">explore_off</span>
      <h1 className="font-heading text-display-lg text-primary mt-md">404</h1>
      <p className="font-body text-body-lg text-on-surface-variant mb-xl max-w-md">
        The page you're looking for has moved or no longer exists.
      </p>
      <Link
        to="/"
        className="bg-secondary text-on-secondary px-xl py-md rounded-lg font-body text-label-md hover:scale-105 active:scale-95 transition-all shadow-md"
      >
        Back to Home
      </Link>
    </div>
  );
}
