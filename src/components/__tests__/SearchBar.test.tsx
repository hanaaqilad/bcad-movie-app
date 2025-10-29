import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from '../../components/SearchBar';

jest.useFakeTimers();

test('test search', async () => {
  const onChange = jest.fn();
  const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });

  render(<SearchBar value="" onChange={onChange} />);

  await user.type(screen.getByPlaceholderText(/search by title/i), 'the');
  expect(onChange).toHaveBeenCalledTimes(0);

  jest.advanceTimersByTime(300);
  expect(onChange).toHaveBeenCalledWith('the');

});
