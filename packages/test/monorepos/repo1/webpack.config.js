const path = require("path");
const webpack = require("webpack");
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserPlugin = require("terser-webpack-plugin");

module.exports = {
  mode: "production",
  // Emit source maps so the "should be transparent" test also guards that the
  // plugin forwards the source maps produced by the loaders it wraps.
  devtool: "source-map",
  context: __dirname,
  entry: {
    bundle: "./app.js",
  },
  output: {
    path: path.join(__dirname, "./dist")
  },
  plugins: [
    new MiniCssExtractPlugin(),
    new webpack.DefinePlugin({ FOO: "'BAR'" })
  ],
  module: {
    rules: [
      {
        test: /\.js?$/,
        use: "babel-loader"
      },
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, /* "style-loader", */ "css-loader"]
      }
    ]
  },
  optimization: {
    // minimize: false,
    // Injecting a loader changes each module's request string, which webpack's default
    // "deterministic" ids hash in. Use order-based "natural" ids so the wrapped and
    // unwrapped builds stay byte-identical when the plugin behaves transparently.
    moduleIds: "natural",
    chunkIds: "natural",
    minimizer: [
      // TerserPlugin need some properties of compiler.webpack function
      new TerserPlugin({ parallel: true }),
    ],
  },
};
