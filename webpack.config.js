// webpack.config.js
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',                 // switch to 'production' for a build
  entry: './main.js',              // your root JS file
  output: {
    filename: 'bundle.[contenthash].js',
    path: path.resolve(__dirname, 'dist'),
    clean: true                       // wipe /dist on each build
  },
  devtool: 'source-map',               // nice for debugging
  devServer: {
    static: './dist',                  // folder to serve
    open: true,                        // auto-opens browser
    hot: true,                         // HMR
    port: 8080
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './index.html',    // injects bundled script tag
      filename: 'index.html'
    }),
    new HtmlWebpackPlugin({
      template: './connecter.html',      // registration page
      filename: 'connecter.html'
    }),
    new HtmlWebpackPlugin({
      template: './creer.html',      // registration page
      filename: 'creer.html'
    }),
    new HtmlWebpackPlugin({
      template: './historique.html',      // registration page
      filename: 'historique.html'
    }),
    new HtmlWebpackPlugin({
      template: './gererlestemplates.html',      // registration page
      filename: 'gererlestemplates.html'
    }),
    new HtmlWebpackPlugin({
      template: './dashboard.html',      // registration page
      filename: 'dashboard.html'
    }),
    new HtmlWebpackPlugin({
      template: './ajouttemplates.html',      // registration page
      filename: 'ajouttemplates.html'
    }),
  ],
  module: {
    rules: [
      // add loaders here if you later want to import CSS, images, etc.
    ]
  }
};
