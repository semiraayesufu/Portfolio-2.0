/* Motion plays on desktop only. Phones and tablets, and anyone who asks for reduced motion, get the still version. */
export const STILL_QUERY = '(prefers-reduced-motion: reduce), (max-width: 820px), (hover: none) and (pointer: coarse)';
export const noMotion = () => typeof window !== 'undefined' && matchMedia(STILL_QUERY).matches;
