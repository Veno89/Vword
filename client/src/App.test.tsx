import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
// We might need to mock SocketProvider if we used it inside App, but we use it in index.tsx.
// However, App uses useSocket().
// Since we have a default value in createContext, it should run fine without the Provider,
// but usually it's better to wrap it or mock it.
// Given the default value is safe, I'll rely on that.

test('renders vword header', () => {
  render(<App />);
  const headerElement = screen.getByText(/Vword/i);
  expect(headerElement).toBeInTheDocument();
});
