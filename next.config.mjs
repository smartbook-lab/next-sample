export default {
  async rewrites() {
    return ['/api/:path*', '/login', '/callback', '/mobile/:path*'].map(
      (source) => ({ source, destination: 'http://127.0.0.1:3001' + source })
    );
  },
};
