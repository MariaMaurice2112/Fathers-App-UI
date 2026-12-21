import type { MetadataRoute } from 'next';
import { APP_NAME } from '@/constants';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${APP_NAME} — المتابعة الرعوية`,
    short_name: APP_NAME,
    description: 'نظام المتابعة الرعوية للأبناء الروحيين',
    lang: 'ar',
    dir: 'rtl',
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF8F4',
    theme_color: '#1A5F5F',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
