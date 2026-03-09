const esbuild = require("esbuild");
const fs = require("fs");

const isWatch = process.argv.includes("--watch");

/** Plugin to inline CSS as a string export */
const inlineCSSPlugin = {
  name: "inline-css",
  setup(build) {
    build.onLoad({ filter: /\.css$/ }, async (args) => {
      const css = await fs.promises.readFile(args.path, "utf8");
      return {
        contents: `export default ${JSON.stringify(css)};`,
        loader: "js",
      };
    });
  },
};

/** Plugin to replace React/ReactDOM imports with window globals */
const roamExternalsPlugin = {
  name: "roam-externals",
  setup(build) {
    // Mark react and react-dom as external
    build.onResolve({ filter: /^react(-dom)?$/ }, (args) => ({
      path: args.path,
      namespace: "roam-external",
    }));
    build.onLoad({ filter: /.*/, namespace: "roam-external" }, (args) => {
      if (args.path === "react-dom") {
        return { contents: "module.exports = window.ReactDOM;", loader: "js" };
      }
      return { contents: "module.exports = window.React;", loader: "js" };
    });
  },
};

const buildOptions = {
  entryPoints: ["src/index.tsx"],
  bundle: true,
  outfile: "extension.js",
  format: "esm",
  target: "es2020",
  jsx: "transform",
  jsxFactory: "React.createElement",
  jsxFragment: "React.Fragment",
  plugins: [inlineCSSPlugin, roamExternalsPlugin],
  define: {
    "process.env.NODE_ENV": '"production"',
  },
};

async function main() {
  if (isWatch) {
    const ctx = await esbuild.context(buildOptions);
    await ctx.watch();
    console.log("Watching for changes...");
  } else {
    await esbuild.build(buildOptions);
    console.log("Build complete: extension.js");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
