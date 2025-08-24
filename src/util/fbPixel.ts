export const fbTrackAddToCart = (item: any) => {
  if (typeof window !== "undefined" && (window as any).fbq) {
    (window as any).fbq("track", "AddToCart", {
      content_name: item.name,
      content_ids: [item.id],
      content_type: "product",
      value: item.salePrice,
      currency: "USD", // আপনার কারেন্সি অনুযায়ী পরিবর্তন করুন
    });
  }
};
