import { so1ve } from "@so1ve/eslint-config";

export default so1ve(
	{
		ignores: [".astro/**", ".cloudflare/**", ".devenv/**", "dist/**"],
	},
	{
		files: ["**/*.astro"],
		rules: {
			"so1ve/import-export-newline": "off",
			"so1ve/pad-after-last-import": "off",
		},
	},
);
