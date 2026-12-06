import React from 'react';
import ResourceManager from '../../components/admin/ResourceManager';
import { content } from '../../services/adminApi';

const parentOptions = async () => {
  const { items } = await content('categories').list({ status: 'active' });
  return items.filter((category) => !category.parentId).map((category) => ({
    value: category.slug,
    label: category.name,
  }));
};

const config = {
  resource: 'categories',
  title: 'Categories',
  subtitle: 'Manage shop categories, subcategories, images and search metadata',
  singular: 'Category',
  plural: 'Categories',
  sortable: true,
  newRecord: () => ({ status: 'draft', parentId: null }),
  optionSources: { parentId: parentOptions },
  row: { thumb: (c) => c.image, primary: (c) => c.name, secondary: (c) => `${c.parentName ? `${c.parentName} / ` : ''}${c.urlSlug || c.slug} · ${c.productCount ?? 0} live product(s)` },
  sections: [
    { title: 'Category', fields: [
      { key: 'status', label: 'Visibility', type: 'status' },
      { key: 'name', label: 'Name', type: 'text', required: true },
      { key: 'urlSlug', label: 'URL slug', type: 'text', required: true, help: 'Used in the category address' },
      { key: 'parentId', label: 'Parent category', type: 'select', options: [], help: 'Leave empty for a main category' },
      { key: 'description', label: 'Description', type: 'textarea', rows: 2 },
      { key: 'image', label: 'Cover image', type: 'image' },
    ] },
    { title: 'Search engine details', fields: [
      { key: 'seoTitle', label: 'SEO title', type: 'text' },
      { key: 'seoDescription', label: 'Meta description', type: 'textarea', rows: 3 },
    ] },
  ],
};

export const AdminCategories = () => <ResourceManager config={config} />;
export default AdminCategories;
