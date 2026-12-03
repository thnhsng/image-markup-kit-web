import { describe, expect, it } from 'vitest';
import { popupPosition, type Anchor } from '../../src/react/Menu';

// Pop-ups fit the room on their side of the button, so a long one scrolls instead of running past the root.

const below: Anchor = { x: 100, y: 0, width: 44, height: 50, above: false };
const above: Anchor = { x: 100, y: 370, width: 44, height: 50, above: true };

describe('popupPosition', () => {
  it('limits a pop-up under its button to the room below it', () => {
    expect(popupPosition(below, 240, { width: 1000, height: 420 })).toEqual({ left: 8, top: 56, maxHeight: 356 });
  });

  it('limits a pop-up above its button to the room above it', () => {
    expect(popupPosition(above, 240, { width: 600, height: 420 })).toEqual({ left: 8, bottom: 56, maxHeight: 356 });
  });

  it('never gives a negative height', () => {
    expect(popupPosition(below, 240, { width: 1000, height: 40 }).maxHeight).toBe(0);
    expect(popupPosition({ ...above, y: 4 }, 240, { width: 600, height: 420 }).maxHeight).toBe(0);
  });

  it('leaves the height to the stylesheet before the root is measured', () => {
    expect(popupPosition(below, 240, { width: 0, height: 0 })).not.toHaveProperty('maxHeight');
    expect(popupPosition(above, 240, { width: 0, height: 0 })).not.toHaveProperty('maxHeight');
  });
});
