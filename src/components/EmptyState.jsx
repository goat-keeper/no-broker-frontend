import { Link } from 'react-router-dom';

export default function EmptyState({ icon, title, description, actionLabel, actionTo, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
      <div className="w-16 h-16 bg-[#F7F7F5] rounded-2xl flex items-center justify-center mb-6 text-[#717171]">
        {icon || (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        )}
      </div>
      <h3 className="text-xl font-semibold text-[#222222] mb-2">{title}</h3>
      <p className="text-sm text-[#717171] max-w-sm leading-relaxed">{description}</p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-6 inline-flex items-center gap-2 bg-[#E85D4A] text-white text-sm font-medium px-6 py-3 rounded-xl hover:bg-[#cf4a38] transition-colors"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-6 inline-flex items-center gap-2 bg-[#E85D4A] text-white text-sm font-medium px-6 py-3 rounded-xl hover:bg-[#cf4a38] transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}


