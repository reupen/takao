import cssnano from "cssnano";
import cssnanoDefaultPreset from "cssnano/presets/default";
import postcssPresetEnv from "postcss-preset-env";
import atImport from "postcss-import";
import postcssCustomMedia from "postcss-custom-media";
import postcssUrl from "postcss-url";
import path from "node:path";

export default {
  plugins: [
    atImport(),
    postcssUrl({
      url: "copy",
      basePath: path.resolve(import.meta.dirname, "node_modules", "inter-ui"),
      assetsPath: "inter-ui",
      useHash: true,
    }),
    postcssCustomMedia(),
    postcssPresetEnv({ stage: 1 }),
    cssnano({
      preset: cssnanoDefaultPreset,
      disable: ["calc"],
    }),
  ],
};
