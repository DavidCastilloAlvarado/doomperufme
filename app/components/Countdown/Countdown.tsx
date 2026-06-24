'use client';

import { useState, useEffect } from 'react';
import {
  calculateTimeRemaining,
  CountdownTime,
} from './countdown-utils';

interface CountdownProps {
  targetDate: Date;
}

export default function Countdown({ targetDate }: CountdownProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [time, setTime] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isComplete: false,
  });

  useEffect(() => {
    setIsMounted(true);
    setTime(calculateTimeRemaining(targetDate));

    const intervalId = setInterval(() => {
      setTime(calculateTimeRemaining(targetDate));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [targetDate]);

  if (!isMounted) {
    return null;
  }

  if (time.isComplete) {
    return (
      <p className="text-3xl md:text-5xl font-bold text-[var(--color-accent1)] animate-pulse">
        ¡Es hora!
      </p>
    );
  }

  const units = [
    { value: time.days, label: 'DAYS' },
    { value: time.hours, label: 'HOURS' },
    { value: time.minutes, label: 'MINS' },
    { value: time.seconds, label: 'SECS' },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-6 md:gap-12">
      {units.map((unit) => (
        <div key={unit.label} className="flex flex-col items-center">
          <span className="text-5xl md:text-7xl lg:text-8xl font-bold tabular-nums tracking-tight">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="text-sm md:text-lg lg:text-xl text-[var(--color-primary2)] mt-2 tracking-widest uppercase">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
