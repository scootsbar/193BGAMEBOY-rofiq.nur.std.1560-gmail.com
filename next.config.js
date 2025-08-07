/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'image.api.playstation.com',
      'i.pravatar.cc',
      'cdn-icons-png.flaticon.com',
      'art.ngfiles.com',
      'images.squarespace-cdn.com',
      'static.wikia.nocookie.net',
      'cdn0.iconfinder.com'
    ],
  },
};

module.exports = nextConfig; 