export type Theme = {
  id: string;
  name: string;
  font: {
    href: string;
    bodyFamily: string;
    headingFamily: string;
  };
};

export const THEMES: Theme[] = [
  {
    id: "urban-cartoon",
    name: "Urban Cartoon",
    font: {
      href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700;900&family=Work+Sans:wght@400;700;900&display=swap",
      bodyFamily: '"Work Sans", sans-serif',
      headingFamily: '"Space Grotesk", sans-serif',
    },
  },
  {
    id: "dark-minimalizm",
    name: "Dark Minimalizm",
    font: {
      href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700&display=swap",
      bodyFamily: '"Plus Jakarta Sans", sans-serif',
      headingFamily: '"Plus Jakarta Sans", sans-serif',
    },
  },
];

export const getRandomTheme = (): Theme =>
  THEMES[Math.floor(Math.random() * THEMES.length)];
