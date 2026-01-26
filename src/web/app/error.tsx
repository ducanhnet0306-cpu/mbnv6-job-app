'use client';

import { useEffect } from 'react';
import type { CSSProperties } from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error to monitoring service
    console.error('App Error:', error);
  }, [error]);

  return (
    <div style={styles.container}>
      <p style={styles.message}>{error?.message}</p>

      <button style={styles.button} onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}

const styles: { [key: string]: CSSProperties } = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: { fontSize: 24, marginBottom: 12 },
  message: { color: '#666', marginBottom: 20 },
  button: {
    padding: '8px 16px',
    background: '#000',
    color: '#fff',
    borderRadius: 6
  }
};
