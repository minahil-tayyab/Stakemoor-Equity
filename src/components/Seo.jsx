import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE } from '../config';

export default function Seo({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
    // Canonical URL for the current route: https://stakemoorequity-au.net/<path>
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    const canonical = pathname === '/' ? SITE.url : `${SITE.url}${pathname.replace(/^\/+/, '')}`;
    link.setAttribute('href', canonical);
  }, [title, description, pathname]);

  return null;
}
