/**
 * Where the lime glow sits on a post's drawn cover, by category (the tone
 * names are Astro Rocket's): product at the foot, engineering at the bottom
 * left, writing at the top right. See fx/ProjectCover.astro.
 */
export type PostCategory = 'product' | 'engineering' | 'writing';

const tones = { product: 'violet', engineering: 'emerald', writing: 'magenta' } as const;

export const toneFor = (category: PostCategory = 'product') => tones[category] ?? 'violet';

/** The icon on a post's drawn cover: its own `icon`, or the category's. */
const icons = { product: 'sparkles', engineering: 'code-xml', writing: 'pen-line' } as const;

export const iconFor = (category: PostCategory = 'product', icon?: string) => icon ?? icons[category] ?? 'file-text';
