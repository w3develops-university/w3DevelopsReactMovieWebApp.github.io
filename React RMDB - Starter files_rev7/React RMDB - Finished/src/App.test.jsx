import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, it, vi } from 'vitest';
import App from './components/App/App';

it('opens a movie from the popular list', async () => {
  const movie = {
    id: 42, title: 'Sample', original_title: 'Sample', overview: 'Test plot',
    runtime: 122, budget: 1000, revenue: 2000, vote_average: 8,
  };
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  vi.stubGlobal('fetch', async url => ({
    json: async () => {
      if (url.includes('/credits')) return { cast: [], crew: [] };
      if (url.includes('/popular')) return { results: [movie], page: 1, total_pages: 1 };
      return movie;
    },
  }));
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  try {
    await act(async () => root.render(<App />));
    expect(container.textContent).toContain('Popular Movies');
    await act(async () => container.querySelector('a[href="/42"]').click());
    expect(container.querySelector('.rmdb-movieinfo h1').textContent).toBe('Sample');
  } finally {
    act(() => root.unmount());
    container.remove();
    history.replaceState(null, '', '/');
    localStorage.clear();
    sessionStorage.clear();
    vi.unstubAllGlobals();
  }
});
