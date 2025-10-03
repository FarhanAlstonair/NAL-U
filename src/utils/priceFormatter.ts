export const formatIndianPrice = (price: number, listingIntent?: string): string => {
  if (listingIntent === 'rent') {
    if (price >= 100000) {
      return `₹${Math.round(price / 100000)} Lakh/month`;
    } else if (price >= 1000) {
      return `₹${Math.round(price / 1000)}K/month`;
    }
    return `₹${price.toLocaleString('en-IN')}/month`;
  }
  
  if (price >= 10000000) { // 1 Crore or more
    return `₹${(price / 10000000).toFixed(1)} Crore`;
  } else if (price >= 100000) { // 1 Lakh or more
    return `₹${Math.round(price / 100000)} Lakh`;
  } else if (price >= 1000) { // 1K or more but less than 1 Lakh
    return `₹${Math.round(price / 1000)}K`;
  } else {
    return `₹${price.toLocaleString('en-IN')}`;
  }
};

export const formatPrice = (price: number): string => {
  return formatIndianPrice(price);
};