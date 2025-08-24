// utils/gtm.ts

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

// Pageview Event
export const pageview = (url: string) => {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'pageview',
      page: url,
    });
  }
};

// Custom Event
export const event = ({ action, category, label, value }: any) => {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: action,
      category,
      label,
      value,
    });
  }
};



export const trackAddToCart = (item: any) => {
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'add_to_cart',
      ecommerce: {
        items: [
          {
            item_name: item.name,
            item_id: item.id,
            price: item.salePrice,
            quantity: 1,
          },
        ],
      },
    });
  }
};
