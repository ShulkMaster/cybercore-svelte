export { default as Tag } from './Tag.svelte';

export type { TagDefaults, TagMode, TagProps, TagSize, TagVariant } from './Tag';

export {
	computeTagClasses,
	getTagDefaults,
	resolveTagMode,
	resolveTagSize,
	resolveTagVariant,
	sizeClassMap,
	variantClassMap
} from './Tag';
