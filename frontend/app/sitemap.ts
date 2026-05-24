import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://placement-roadmap.vercel.app';
  const routes = ['', '/courses', '/coding', '/dashboard', '/aptitude', '/interviews', '/resume', '/community', '/auth/login', '/auth/signup'];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8
  }));
}
