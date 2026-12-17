import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

test('renders an empty film form with all genre options', () => {
  render(<App />);

  expect(screen.getByLabelText('Tytuł filmu')).toHaveValue('');
  expect(screen.getByLabelText('Rodzaj')).toHaveValue('');
  expect(screen.getByRole('option', { name: '' })).toHaveValue('');
  expect(screen.getByRole('option', { name: 'Komedia' })).toHaveValue('1');
  expect(screen.getByRole('option', { name: 'Obyczajowy' })).toHaveValue('2');
  expect(screen.getByRole('option', { name: 'Sensacyjny' })).toHaveValue('3');
  expect(screen.getByRole('option', { name: 'Horror' })).toHaveValue('4');
});

test('logs the entered title and selected genre when submitted', () => {
  const log = jest.spyOn(console, 'log').mockImplementation(() => {});
  render(<App />);

  fireEvent.change(screen.getByLabelText('Tytuł filmu'), {
    target: { value: 'Przykładowy film' },
  });
  fireEvent.change(screen.getByLabelText('Rodzaj'), {
    target: { value: '3' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Dodaj' }));

  expect(log).toHaveBeenCalledWith('tytul: Przykładowy film; rodzaj: 3');
  log.mockRestore();
});
