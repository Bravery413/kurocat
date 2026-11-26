/**
 * Standard QWERTY touch-typing left / right hand assignment.
 * Used so KuroCat's two front paws follow human typing habits
 * instead of crude left/right screen halves or tail as a third hand.
 */

export type TypingHand = 'left' | 'right';

/** Keys typically pressed by the left hand (incl. left modifiers / F1–F5). */
const LEFT_HAND_KEYS = new Set<string>([
  // number / function / escape cluster (left half)
  'esc',
  'grave',
  '1',
  '2',
  '3',
  '4',
  '5',
  'f1',
  'f2',
  'f3',
  'f4',
  'f5',
  // letter rows
  'tab',
  'q',
  'w',
  'e',
  'r',
  't',
  'caps',
  'a',
  's',
  'd',
  'f',
  'g',
  'lshift',
  'z',
  'x',
  'c',
  'v',
  'b',
  // modifiers
  'lctrl',
  'lwin',
  'lalt',
]);

/** Keys typically pressed by the right hand (incl. nav / numpad / F6–F12). */
const RIGHT_HAND_KEYS = new Set<string>([
  '6',
  '7',
  '8',
  '9',
  '0',
  'minus',
  'equal',
  'bs',
  'f6',
  'f7',
  'f8',
  'f9',
  'f10',
  'f11',
  'f12',
  'y',
  'u',
  'i',
  'o',
  'p',
  'lb',
  'rb',
  'bslash',
  'h',
  'j',
  'k',
  'l',
  'semi',
  'quote',
  'enter',
  'n',
  'm',
  'comma',
  'dot',
  'slash',
  'rshift',
  'ralt',
  'rwin',
  'rctrl',
  'menu',
  'space', // standard touch-typing: right thumb
  // nav / system
  'prt',
  'scr',
  'pau',
  'ins',
  'home',
  'pgup',
  'del',
  'end',
  'pgdn',
  'up',
  'down',
  'left',
  'right',
  // media + numpad (always right hand)
  'm_mute',
  'm_vdown',
  'm_vup',
  'm_calc',
  'numlk',
  'np_div',
  'np_mul',
  'np_sub',
  'np_add',
  'np_ent',
  'np_dot',
  'np_0',
  'np_1',
  'np_2',
  'np_3',
  'np_4',
  'np_5',
  'np_6',
  'np_7',
  'np_8',
  'np_9',
]);

/**
 * Resolve which front paw should press a key under human typing habits.
 * Unknown ids fall back to geometric half-split via `fallbackIsLeft`.
 */
export function typingHandForKey(
  keyId: string,
  fallbackIsLeft: boolean,
): TypingHand {
  if (LEFT_HAND_KEYS.has(keyId)) return 'left';
  if (RIGHT_HAND_KEYS.has(keyId)) return 'right';
  return fallbackIsLeft ? 'left' : 'right';
}
