// schemas/product.ts
export default {
  name: 'product',
  title: 'Lubricant Product',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Product Name',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'string' },
        { name: 'ar', title: 'Arabic (RTL)', type: 'string' },
        { name: 'fr', title: 'French', type: 'string' },
      ],
    },
    {
      name: 'slug',
      title: 'URL Slug',
      type: 'slug',
      options: { source: 'title.en', maxLength: 96 },
    },
    {
      name: 'mainImage',
      title: 'Product Image (High Res)',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'viscosity',
      title: 'Viscosity (e.g., 5W-30)',
      type: 'string',
      options: {
        list: [
          { title: '0W-20', value: '0w20' },
          { title: '5W-30', value: '5w30' },
          { title: '10W-40', value: '10w40' },
          { title: '15W-40', value: '15w40' },
          { title: '20W-50', value: '20w50' },
        ],
      },
    },
    {
      name: 'description',
      title: 'Description',
      type: 'object',
      fields: [
        { name: 'en', title: 'English', type: 'text' },
        { name: 'ar', title: 'Arabic', type: 'text' },
        { name: 'fr', title: 'French', type: 'text' },
      ],
    },
    {
      name: 'specifications',
      title: 'Technical Specifications (PDF/SDS)',
      type: 'file',
    },
    {
        name: 'seo',
        title: 'SEO Settings',
        type: 'object',
        fields: [
            { name: 'metaTitle', type: 'string' },
            { name: 'metaDescription', type: 'text' }
        ]
    }
  ],
};