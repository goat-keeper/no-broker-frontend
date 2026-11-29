import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <div className="mb-4 text-8xl font-bold text-[#E5E5E5]">404</div>
      <h1 className="mb-2 text-2xl font-bold text-[#222222]">Page not found</h1>
      <p className="mb-8 max-w-sm text-[#717171]">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="rounded-xl bg-[#E85D4A] px-6 py-3 font-semibold text-white hover:bg-[#cf4a38]"
      >
        Back to Home
      </Link>
    </div>
  );
}
