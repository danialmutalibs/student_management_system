/** @type {import('next').NextConfig} */
const nextConfig = {

};

module.exports = nextConfig;

// next.config.js
module.exports = {
  webpackDevMiddleware: config => {
    config.watchOptions.ignored = ['**/pagefile.sys', '**/swapfile.sys', '**/hiberfil.sys', '**/System Volume Information'];
    return config;
  },
}

