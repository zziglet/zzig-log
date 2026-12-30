import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import Character from '@/components/illustration/Character';
import DeskLamp from '@/components/illustration/DeskLamp';
import { CHARACTERS, CharacterName } from '@/components/illustration/characters';

afterEach(cleanup);

describe('Character', () => {
  it.each(Object.keys(CHARACTERS) as CharacterName[])('draws %s with both expressions and hides it from screen readers', (name) => {
    const { container } = render(<Character name={name} glad />);
    const svg = container.querySelector('svg');

    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('data-glad', 'true');
    expect(container.querySelectorAll('[data-mood]')).toHaveLength(2);
  });
});

describe('DeskLamp', () => {
  it('cycles through bright, dim and off', () => {
    render(<DeskLamp />);
    const button = screen.getByRole('button', { name: '조명 밝기 바꾸기, 현재 밝게' });
    const light = screen.getByTestId('lamp-light');

    expect(light).toHaveStyle({ opacity: '1' });

    fireEvent.click(button);
    expect(button).toHaveAccessibleName('조명 밝기 바꾸기, 현재 은은하게');
    expect(light).toHaveStyle({ opacity: '0.5' });

    fireEvent.click(button);
    expect(light).toHaveStyle({ opacity: '0' });

    fireEvent.click(button);
    expect(light).toHaveStyle({ opacity: '1' });
  });
});
