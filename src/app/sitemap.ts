import { MetadataRoute } from 'next';
import { getProducts, getCategories } from '@/lib/api/products';
import { getProjects } from '@/lib/api/projects';
import { siteConfig } from '@/lib/site-config';

/** Update when page copy or catalog items change significantly. */
const LAST_MODIFIED = new Date('2026-12-26');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  const [products, categories, projects] = await Promise.all([
    getProducts(),
    getCategories(),
    getProjects(),
  ]);

  const routes = ['', '/collection', '/projects', '/about', '/contact', '/faq'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const legalRoutes = ['/privacy', '/terms'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'yearly' as const,
    priority: 0.3,
  }));

  const categoryRoutes = categories.map((cat) => ({
    url: `${baseUrl}/collection/${cat.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const productRoutes = products.map((prod) => ({
    url: `${baseUrl}/collection/${prod.category}/${prod.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const projectRoutes = projects.map((proj) => ({
    url: `${baseUrl}/projects/${proj.slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...routes, ...legalRoutes, ...categoryRoutes, ...productRoutes, ...projectRoutes];
}
