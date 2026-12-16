import { useEffect, useState } from 'react';
import { formatClock } from '../lib/time';
import { site } from '../content';

export default function Clock({ showDate = false, className = '' }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const { time, day } = formatClock(now, site.timeZone);
  return (
    <span className={`tabular-nums ${className}`}>
      <time dateTime={now.toISOString()}>
        {time} {site.timeZoneLabel}
      </time>
      {showDate && <span className="ml-3 opacity-60">{day}</span>}
    </span>
  );
}
