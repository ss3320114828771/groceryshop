/**
 * Utility to join Tailwind classes together cleanly.
 * This ensures that your multi-colored gradients and 3D transforms 
 * don't conflict with each other.
 */
export function cn(...inputs: (string | undefined | null | boolean | {[key: string]: boolean})[]) {
  const classes: string[] = [];

  inputs.forEach((input) => {
    if (!input) return;

    if (typeof input === 'string') {
      classes.push(input);
    } else if (typeof input === 'object') {
      Object.entries(input).forEach(([key, value]) => {
        if (value) classes.push(key);
      });
    }
  });

  return classes.join(' ');
}

/**
 * Format currency for the Cart and Product pages
 */
export const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

/**
 * Advanced Dynamic Gradient Generator
 * Returns a poly-featured gradient string based on a theme key
 */
export const getGradientTheme = (theme: 'fruit' | 'dairy' | 'bakery' | 'meat' | 'spices') => {
  const themes = {
    fruit: 'from-green-400 via-emerald-500 to-cyan-600',
    dairy: 'from-blue-400 via-indigo-500 to-purple-600',
    bakery: 'from-yellow-400 via-orange-500 to-red-500',
    meat: 'from-red-500 via-pink-600 to-purple-700',
    spices: 'from-orange-400 via-amber-500 to-yellow-600',
  };
  return themes[theme] || themes.fruit;
};