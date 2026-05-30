import type { Preview } from '@storybook/sveltekit';
import CyberTheme from '../src/lib/CyberTheme.svelte';
import 'cybercore-css/dist/cybercore.css';

const preview: Preview = {
	decorators: [
		() => ({
			Component: CyberTheme
			// Every Storybook story is now wrapped in <CyberTheme>.
			// This guarantees:
			// - cybercore-css is loaded (its import runs inside CyberTheme)
			// - Svelte context ('cyber:defaults') is provided so getButtonDefaults()
			//   (and future component defaults) resolve correctly inside stories.
			// Solves unstyled plain buttons + missing context in isolated story renders.
		})
	],
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i
			}
		},

		a11y: {
			// 'todo' - show a11y violations in the test UI only
			// 'error' - fail CI on a11y violations
			// 'off' - skip a11y checks entirely
			test: 'todo'
		}
	}
};

export default preview;
