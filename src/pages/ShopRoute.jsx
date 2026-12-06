import React from 'react';
import { useParams } from 'react-router-dom';
import { usePublicContent } from '../context/PublicContentContext';
import ContentState from '../components/ContentState';
import ProductDetail from './ProductDetail';
import Shop from './Shop';
import NotFound from './NotFound';

// One-segment /shop/:id URLs are existing product URLs and category paths. Prefer a real
// product slug when both happen to match; otherwise resolve a known category in the shop.
export const ShopRoute = () => {
  const { id } = useParams();
  const { content, status, retry } = usePublicContent();
  if (status !== 'ready') return <ContentState status={status} retry={retry} variant="grid" />;

  const isProduct = content.products.some((product) => product.slug === id || product.id === id);
  const isCategory = content.categories.some((category) =>
    category.slug === id || (!category.parentId && category.urlSlug === id),
  );
  return isCategory && !isProduct ? <Shop /> : <ProductDetail />;
};

export const ShopCategoryRoute = () => {
  const { categorySlug, subCategorySlug } = useParams();
  const { content, status, retry } = usePublicContent();
  if (status !== 'ready') return <ContentState status={status} retry={retry} variant="grid" />;
  const parent = content.categories.find((category) =>
    !category.parentId && (category.slug === categorySlug || category.urlSlug === categorySlug),
  );
  const child = content.categories.find((category) =>
    category.parentId === parent?.slug && category.urlSlug === subCategorySlug,
  );
  return child ? <Shop /> : <NotFound />;
};

export default ShopRoute;
