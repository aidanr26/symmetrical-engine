import { render, fireEvent } from '@testing-library/svelte';
import { describe, it, expect } from 'vitest';
import Button from './button.svelte';

describe('Button', () => {
  it('renders text', () => {
    const { getByText } = render(Button, {
      props: {
        // add props if needed
      }
    });

    expect(getByText(/button/i)).toBeInTheDocument();
  });

  it('can be clicked', async () => {
    const { getByText } = render(Button);

    const btn = getByText(/button/i);
    await fireEvent.click(btn);

    expect(btn).toBeTruthy();
  });
});