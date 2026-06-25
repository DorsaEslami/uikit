import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    "components/accordion/index": "src/components/accordion/index.tsx",
    "components/alert/index": "src/components/alert/index.tsx",
    "components/alert-dialog/index": "src/components/alert-dialog/index.tsx",
    "components/badge/index": "src/components/badge/index.tsx",
    "components/breadcrumb/index": "src/components/breadcrumb/index.tsx",
    "components/button/index": "src/components/button/index.tsx",
    "components/button-group/index": "src/components/button-group/index.tsx",
    "components/calendar/index": "src/components/calendar/index.tsx",
    "components/card/index": "src/components/card/index.tsx",
    "components/carousel/index": "src/components/carousel/index.tsx",
    "components/chart/index": "src/components/chart/index.tsx",
    "components/checkbox/index": "src/components/checkbox/index.tsx",
    "components/combobox/index": "src/components/combobox/index.tsx",
    "components/command/index": "src/components/command/index.tsx",
    "components/context-menu/index": "src/components/context-menu/index.tsx",
    "components/date-picker/index": "src/components/date-picker/index.tsx",
    "components/dialog/index": "src/components/dialog/index.tsx",
    "components/direction/index": "src/components/direction/index.tsx",
    "components/drawer/index": "src/components/drawer/index.tsx",
    "components/dropdown-menu/index": "src/components/dropdown-menu/index.tsx",
    "components/empty/index": "src/components/empty/index.tsx",
    "components/field/index": "src/components/field/index.tsx",
    "components/hover-card/index": "src/components/hover-card/index.tsx",
    "components/icon/index": "src/components/icon/index.tsx",
    "components/input/index": "src/components/input/index.tsx",
    "components/input-group/index": "src/components/input-group/index.tsx",
    "components/input-otp/index": "src/components/input-otp/index.tsx",
    "components/item/index": "src/components/item/index.tsx",
    "components/label/index": "src/components/label/index.tsx",
    "components/lightbox/index": "src/components/lightbox/index.tsx",
    "components/menubar/index": "src/components/menubar/index.tsx",
    "components/navigation-menu/index": "src/components/navigation-menu/index.tsx",
    "components/pagination/index": "src/components/pagination/index.tsx",
    "components/popover/index": "src/components/popover/index.tsx",
    "components/progress/index": "src/components/progress/index.tsx",
    "components/radio-group/index": "src/components/radio-group/index.tsx",
    "components/scroll-area/index": "src/components/scroll-area/index.tsx",
    "components/select/index": "src/components/select/index.tsx",
    "components/separator/index": "src/components/separator/index.tsx",
    "components/sheet/index": "src/components/sheet/index.tsx",
    "components/sidebar/index": "src/components/sidebar/index.tsx",
    "components/skeleton/index": "src/components/skeleton/index.tsx",
    "components/slider/index": "src/components/slider/index.tsx",
    "components/sonner/index": "src/components/sonner/index.tsx",
    "components/spinner/index": "src/components/spinner/index.tsx",
    "components/switch/index": "src/components/switch/index.tsx",
    "components/table/index": "src/components/table/index.tsx",
    "components/tabs/index": "src/components/tabs/index.tsx",
    "components/textarea/index": "src/components/textarea/index.tsx",
    "components/toggle/index": "src/components/toggle/index.tsx",
    "components/toggle-group/index": "src/components/toggle-group/index.tsx",
    "components/tooltip/index": "src/components/tooltip/index.tsx",
    "theme/index": "src/theme/index.ts",
    "utils/index": "src/utils/index.ts",
    "hooks/use-mobile": "src/hooks/use-mobile.ts",
  },
  format: ["esm"],
  dts: false,
  splitting: false,
  sourcemap: false,
  clean: true,
  treeshake: true,
  minify: true,
  external: [
    "react",
    "react-dom",
    "@base-ui/react",
    "@radix-ui/react-dialog",
    "@radix-ui/react-slot",
    "@tanstack/react-table",
    "lucide-react",
    "next-themes",
    "sonner",
    "yet-another-react-lightbox",
    "cmdk",
    "embla-carousel-react",
    "input-otp",
    "vaul",
    "recharts",
    "date-fns",
    "date-fns-jalali",
    "@daypicker/persian",
    "react-day-picker",
  ],
  esbuildOptions(options) {
    options.jsx = "automatic";
  },
  onSuccess: async () => {
    const fs = await import("fs");
    const path = await import("path");

    const globalsCss = fs.readFileSync(path.resolve("src/styles/globals.css"), "utf-8");
    let iconCss = fs.readFileSync(path.resolve("src/utils/styles/saina-icon.css"), "utf-8");

    iconCss = iconCss.replace(/\.\.\/assets\//g, './assets/');

    const mergedCss = globalsCss.replace(
      "@import '../utils/styles/saina-icon.css';",
      iconCss
    );

    try {
      const postcss = (await import("postcss")).default;
      const tailwindcssPlugin = (await import("@tailwindcss/postcss")).default;

      const result = await postcss([
        tailwindcssPlugin,
      ]).process(mergedCss, {
        from: undefined,
      });

      fs.writeFileSync(path.resolve("dist/styles.css"), result.css);
      console.log("CSS compiled with Tailwind and copied to dist/styles.css");
    } catch (error) {
      console.error("Failed to compile Tailwind CSS:", error);
      fs.writeFileSync(path.resolve("dist/styles.css"), mergedCss);
      console.log("CSS merged (without Tailwind compilation) and copied to dist/styles.css");
    }

    const srcAssets = path.resolve("src/utils/assets");
    const destAssets = path.resolve("dist/assets");
    fs.cpSync(srcAssets, destAssets, { recursive: true });
    console.log("Assets copied to dist/assets");

    // esbuild strips top-level "use client" directives during bundling. These
    // two components are meant to be used directly inside a Server Component
    // (e.g. the Next.js root layout), so re-add the directive to their output.
    const useClientOutputs = [
      "dist/components/sonner/index.js",
      "dist/theme/index.js",
    ];
    for (const rel of useClientOutputs) {
      const file = path.resolve(rel);
      const code = fs.readFileSync(file, "utf-8");
      if (!/^\s*["']use client["']/.test(code)) {
        fs.writeFileSync(file, `"use client";\n${code}`);
        console.log(`Added "use client" directive to ${rel}`);
      }
    }
  },
});
