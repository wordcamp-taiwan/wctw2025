const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = {
  ...defaultConfig,
  entry: {
    style: './src/style.scss'
  },
  plugins: [
    ...defaultConfig.plugins.filter(plugin => !(plugin instanceof MiniCssExtractPlugin)),
    new MiniCssExtractPlugin({
      filename: 'style.css'
    })
  ]
};