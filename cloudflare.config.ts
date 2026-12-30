import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "so1ve-dev",
		compatibilityDate: "2026-12-30",
		domains: ["so1ve.dev", "www.so1ve.dev"],
		previewUrls: true,
		assets: {
			htmlHandling: "auto-trailing-slash",
			notFoundHandling: "404-page",
		},
		observability: {
			enabled: true,
			logs: {
				enabled: true,
				headSamplingRate: 1,
			},
			traces: {
				enabled: true,
				headSamplingRate: 0.05,
			},
		},
	},
});
