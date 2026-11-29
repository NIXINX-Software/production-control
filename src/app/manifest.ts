import type { MetadataRoute } from 'next';
import {PC_TENANT} from '@/lib/pc-tenant';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PC_TENANT.name} Production Control`,
    short_name: PC_TENANT.id==='htl'?'HT Production':'Production Control',
    description: 'Conteo de inventario y control de producción',
    id: '/',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7FAF8',
    theme_color: '#E7F5EF',
    icons: [
      { src: '/brand-icon?size=192&v=2.1', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/brand-icon?size=512&v=2.1', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
