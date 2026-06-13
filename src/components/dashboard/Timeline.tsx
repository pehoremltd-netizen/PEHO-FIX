'use client';

interface TimelineEvent {
  status: string;
  note?: string | null;
  createdAt: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-500',
  ASSIGNED: 'bg-blue-500',
  IN_PROGRESS: 'bg-primary-500',
  COMPLETED: 'bg-green-500',
  CANCELLED: 'bg-red-500',
};

const statusLabels: Record<string, string> = {
  PENDING: 'Pending',
  ASSIGNED: 'Assigned',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

export default function Timeline({ events }: TimelineProps) {
  if (!events.length) return null;

  return (
    <div className="relative space-y-0">
      {events.map((event, i) => (
        <div key={i} className="flex gap-4 pb-6 relative">
          <div className="flex flex-col items-center">
            <div className={`w-3 h-3 rounded-full ${statusColors[event.status] || 'bg-dark-500'} ring-2 ring-dark-800 z-10`} />
            {i < events.length - 1 && <div className="w-0.5 flex-1 bg-dark-600 -mt-1" />}
          </div>
          <div className="flex-1 -mt-1">
            <p className="text-sm font-medium text-dark-100">{statusLabels[event.status] || event.status}</p>
            {event.note && <p className="text-xs text-dark-400 mt-0.5">{event.note}</p>}
            <p className="text-xs text-dark-500 mt-0.5">
              {new Date(event.createdAt).toLocaleDateString('en-NG', {
                day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
              })}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
