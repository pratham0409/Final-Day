import { render, fireEvent } from '@testing-library/react';
import CommentBox from './CommentBox';

test('calls onPost with input value and clears input', () => {
    const mockOnPost = jest.fn();
    const { getByTestId } = render(<CommentBox onPost={mockOnPost} />);

    const input = getByTestId('comment-input');
    const button = getByTestId('post-button');

    fireEvent.change(input, { target: { value: 'Hello world' } });
    fireEvent.click(button);

    expect(mockOnPost).toHaveBeenCalledWith('Hello world');
    expect(input.value).toBe('');
});
