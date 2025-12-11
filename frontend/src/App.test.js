import { render, screen } from '@testing-library/react';
import App from './App';

test('renders CV Screening Tool header', () => {
  render(<App />);
  const headerElement = screen.getByText(/CV Screening Tool/i);
  expect(headerElement).toBeInTheDocument();
});
