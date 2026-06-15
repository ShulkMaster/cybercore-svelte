// Button module barrel — exports the entire button family + all public types.
// This is the recommended import path for consumers wanting buttons:
//   import { Button, ButtonProps, IconButton } from 'cyber-svelte/buttons';

export { default as Button } from './Button/Button.svelte';
export { default as IconButton } from './IconButton/IconButton.svelte';
export { default as LinkButton } from './LinkButton/LinkButton.svelte';

export type { ButtonProps } from './Button/Button';
export type { IconButtonProps } from './IconButton/IconButton';
export type { LinkButtonProps } from './LinkButton/LinkButton';

// Also re-export shared button types for convenience
export type { ButtonVariant, ButtonSize } from '$lib/types';
