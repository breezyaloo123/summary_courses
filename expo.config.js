
module.exports = {
  name: 'summarizecourses',
  version: '1.0.0',
  extra: {
    // your extra configs
  },
  web: {
    bundler: 'metro',
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        pathRewrite: { '^/api': '' },
      },
    },
  },
  plugins: [
    'expo-router',
  ],
};
