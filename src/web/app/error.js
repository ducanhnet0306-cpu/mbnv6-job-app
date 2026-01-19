'use client';

import { useEffect } from 'react';

export default function Error({ error, reset }) {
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

const styles = {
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
