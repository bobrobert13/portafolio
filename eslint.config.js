import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

export default tseslint.config(
	{
		ignores: [
			'dist/**',
			'.astro/**',
			'node_modules/**',
			'graphify-out/**',
			'public/**',
			'.agents/**',
			'.kilo/**',
			'.koma/**',
			'.claude/**',
			'.commandcode/**',
		],
	},

	js.configs.recommended,
	...tseslint.configs.recommended,

	...astro.configs['flat/recommended'],

	// Vue only owns `.vue`; the shared flat configs carry no `files` filter.
	...vue.configs['flat/recommended'].map((config) => ({
		...config,
		files: config.files ?? ['**/*.vue'],
	})),

	// `<script setup lang="ts">` needs the TS parser inside the Vue SFC parser.
	{
		files: ['**/*.vue'],
		languageOptions: {
			parser: vueParser,
			parserOptions: {
				parser: tseslint.parser,
				extraFileExtensions: ['.vue'],
			},
		},
		rules: {
			// The repo indents with tabs; Vue's defaults assume spaces.
			'vue/html-indent': ['warn', 'tab'],
			'vue/script-indent': ['warn', 'tab', { baseIndent: 0 }],
			// Optional props without a default are valid with `withDefaults`.
			'vue/require-default-prop': 'off',
		},
	},

	{
		rules: {
			// The TypeScript rule reports `.astro` frontmatter and `.ts` alike;
			// keeping the base rule on would double-report the same import.
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{ argsIgnorePattern: '^_', varsIgnorePattern: '^_', ignoreRestSiblings: true },
			],
			'no-console': ['warn', { allow: ['warn', 'error'] }],
		},
	},

	{
		files: ['functions/**/*.js', 'scripts/**/*.mjs'],
		languageOptions: {
			globals: { ...globals.node, ...globals.worker },
		},
		rules: {
			'no-console': 'off',
		},
	},

	{
		files: ['*.config.{js,mjs,ts}', 'eslint.config.js'],
		languageOptions: {
			globals: globals.node,
		},
	},
);
