interface PaginationProps {
    page: number;
    totalPages: number;
    limit: number;
    total: number;
    onPageChange: (page: number) => void;
    onLimitChange: (limit: number) => void;
}

export default function Pagination({ page, totalPages, limit, total, onPageChange, onLimitChange }: PaginationProps) {
    return (
        <div className="flex items-center justify-between px-6 py-4 border-t border-border">
            <div className="flex items-center gap-2">
                <span className="text-text-muted text-sm">Redova po stranici:</span>
                <select
                    value={limit}
                    onChange={(e) => onLimitChange(Number(e.target.value))}
                    className="bg-background border border-border rounded-lg px-3 py-1.5 text-white text-sm focus:outline-none focus:border-primary appearance-none"
                >
                    <option value={10}>10</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                </select>
            </div>

            <div className="flex items-center gap-2">
        <span className="text-text-muted text-sm">
          {total === 0 ? '0' : `${(page - 1) * limit + 1}–${Math.min(page * limit, total)}`} od {total}
        </span>
                <button
                    onClick={() => onPageChange(page - 1)}
                    disabled={page === 1}
                    className="px-3 py-1.5 rounded-lg text-sm text-text-muted hover:text-white hover:bg-border transition-colors disabled:opacity-30"
                >
                    ←
                </button>
                <span className="text-white text-sm">{page} / {totalPages || 1}</span>
                <button
                    onClick={() => onPageChange(page + 1)}
                    disabled={page >= totalPages}
                    className="px-3 py-1.5 rounded-lg text-sm text-text-muted hover:text-white hover:bg-border transition-colors disabled:opacity-30 "
                >
                    →
                </button>
            </div>
        </div>
    );
}