import type { StatusId } from '@/content/types';

export function StatusBadge({ status, label }: { status: StatusId; label: string }) {
  return (
    <span className={`status status--${status}`} data-status={status}>
      <span className="status__dot" aria-hidden="true" />
      {label}
    </span>
  );
}
