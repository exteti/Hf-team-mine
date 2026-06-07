/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'firebasestorage.googleapis.com',
      'avatars.steamstatic.com',
      'steamcdn-a.akamaihd.net',
    ],
  },
};

export default nextConfig;
