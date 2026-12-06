// Admin API: content CRUD, publishing, dashboard and media (FastAPI /api/admin/*).
import api from '../lib/api';

// Saving content changes what Publish would put live; the publish bar listens for this
export const CONTENT_CHANGED_EVENT = 'symmetry:content-changed';
const changed = (result) => {
  window.dispatchEvent(new Event(CONTENT_CHANGED_EVENT));
  return result;
};

const enc = encodeURIComponent;

export const content = (resource) => ({
  list: ({ status = 'active', q } = {}) => {
    const params = new URLSearchParams({ status });
    if (q) params.set('q', q);
    return api(`/admin/${resource}?${params}`);
  },
  get: (id) => api(`/admin/${resource}/${enc(id)}`),
  create: (record) => api(`/admin/${resource}`, { method: 'POST', body: record }).then(changed),
  update: (id, record) => api(`/admin/${resource}/${enc(id)}`, { method: 'PUT', body: record }).then(changed),
  archive: (id) => api(`/admin/${resource}/${enc(id)}/archive`, { method: 'POST' }).then(changed),
  restore: (id) => api(`/admin/${resource}/${enc(id)}/restore`, { method: 'POST' }).then(changed),
  // Only archived records can be deleted (the server refuses others)
  remove: (id) => api(`/admin/${resource}/${enc(id)}`, { method: 'DELETE' }).then(changed),
  reorder: (ids) => api(`/admin/${resource}-order`, { method: 'PUT', body: { ids } }).then(changed),
});

export const publishing = {
  status: () => api('/admin/publish/status'),
  publish: () => api('/admin/publish', { method: 'POST' }).then(changed),
  history: (limit = 20) => api(`/admin/publish/history?limit=${limit}`),
  restore: (id) => api(`/admin/publish/restore/${enc(id)}`, { method: 'POST' }).then(changed),
};

export const dashboard = () => api('/admin/dashboard');

export const media = {
  list: ({ q, unused, noalt } = {}) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (unused) params.set('unused', 'true');
    if (noalt) params.set('noalt', 'true');
    return api(`/admin/media?${params}`);
  },
  addByUrl: (url, altText) => api('/admin/media', { method: 'POST', body: { url, altText } }),
  sign: (folder) => api('/admin/media/sign', { method: 'POST', body: { folder } }),
  registerCloudinary: (upload) => api('/admin/media/cloudinary', { method: 'POST', body: upload }),
  update: (id, changes) => api(`/admin/media/${enc(id)}`, { method: 'PATCH', body: changes }).then(changed),
  remove: (id) => api(`/admin/media/${enc(id)}`, { method: 'DELETE' }),
};

// Inbox: inquiries, applications, orders (+ newsletter)
export const INBOX_CHANGED_EVENT = 'symmetry:inbox-changed';
const inboxChanged = (result) => {
  window.dispatchEvent(new Event(INBOX_CHANGED_EVENT));
  return result;
};

export const inbox = (kind) => ({
  list: ({ status, q } = {}) => {
    const params = new URLSearchParams();
    if (status && status !== 'all') params.set('status', status);
    if (q) params.set('q', q);
    return api(`/admin/${kind}?${params}`);
  },
  update: (id, changes) => api(`/admin/${kind}/${enc(id)}`, { method: 'PATCH', body: changes }).then(inboxChanged),
  remove: (id) => api(`/admin/${kind}/${enc(id)}`, { method: 'DELETE' }).then(inboxChanged),
});

export const inboxCounts = () => api('/admin/inbox/counts');

export const newsletter = {
  list: () => api('/admin/newsletter'),
  unsubscribe: (id) => api(`/admin/newsletter/${enc(id)}/unsubscribe`, { method: 'POST' }),
  csvUrl: '/api/admin/newsletter?format=csv',
};

// Orders: status, payment, delivery details, tax invoice, CSV export
export const orders = {
  get: (id) => api(`/admin/orders/${enc(id)}`),
  update: (id, changes) => api(`/admin/orders/${enc(id)}`, { method: 'PATCH', body: changes }).then(inboxChanged),
  invoice: (id) => api(`/admin/orders/${enc(id)}/invoice`, { method: 'POST' }),
  // A plain link: the browser downloads the CSV with the admin's session cookie
  exportUrl: ({ status, q, from, to } = {}) => {
    const params = new URLSearchParams();
    if (status && status !== 'all') params.set('status', status);
    if (q) params.set('q', q);
    if (from) params.set('from', from);
    if (to) params.set('to', to);
    return `/api/admin/orders-export?${params}`;
  },
};

// Inventory: stock and prices, live on the shop at once (no publish)
export const inventory = {
  list: () => api('/admin/inventory'),
  update: (id, changes) => api(`/admin/inventory/${enc(id)}`, { method: 'PATCH', body: changes }),
  bulk: (ids, availability) => api('/admin/inventory', { method: 'PATCH', body: { ids, availability } }),
};

// Customers: shop accounts (sign-ups), their orders, switching an account off
export const customers = {
  list: ({ q, status } = {}) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (status && status !== 'all') params.set('status', status);
    return api(`/admin/customers?${params}`);
  },
  get: (id) => api(`/admin/customers/${enc(id)}`),
  update: (id, changes) => api(`/admin/customers/${enc(id)}`, { method: 'PATCH', body: changes }),
};
