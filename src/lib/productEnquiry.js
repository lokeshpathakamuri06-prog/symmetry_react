export const productEnquiryPath = (product) => {
  const name = typeof product === 'string' ? product : product?.name;
  const query = new URLSearchParams({ product: name || 'Furniture enquiry' });
  return `/contact?${query.toString()}#inquiry-form`;
};
