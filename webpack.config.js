var path = require('path');

var webpack = require('webpack');

var config = {
    entry: path.resolve(__dirname, 'src/index.js'),
    output: {
        path: '/Users/alex/git/med/med/src/main/webapp/WEB-INF/resources/js/',
        filename: 'main.js'
    },
    module: {
        loaders: [{
            test: /\.jsx?$/,
            loader: 'babel',
            query: {
                presets: ['es2015', 'react', 'stage-0']
            },
            exclude: /node_modules/
        }],
        plugins: [
            new webpack.optimize.UglifyJsPlugin({
                include: /\.min\.js$/, minimize: true
            })
        ]
    },

};

module.exports = config;