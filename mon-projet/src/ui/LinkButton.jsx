import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function LinkButton({ to, children }) {
  const navigate = useNavigate();
  const className = 'text-sm text-blue-300 hover:text-blue-900 hover:underline';

  if (to === '-1') {
    return (
      <button onClick={() => navigate(-1)} className={className}>
        {' '}
        {children}
      </button>
    );
  }
  return (
    <Link to={to} className={className}>
      &larr; {children}
    </Link>
  );
}
