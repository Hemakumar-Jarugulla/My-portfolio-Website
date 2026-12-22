import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="toast-notice">
      <CheckCircle2 size={18} color="var(--accent-emerald)" />
      <span>{message}</span>
    </div>
  );
}
