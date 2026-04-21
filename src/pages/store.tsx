import Head from "next/head";
import type { GetServerSideProps } from "next";
import { getRandomTheme, type Theme } from "@/entities/theme";
import type { Product } from "@/entities/product";
import { fetchProducts } from "@/shared/api/products";
import { COOKIE_NAME } from "@/shared/config/constants";
import { readCookie } from "@/shared/lib/cookies";
import { THEMES } from "@/entities/theme";
import { StoreHeader } from "@/widgets/store-header";
import { ProductGrid } from "@/widgets/product-grid";

type Props = {
  theme: Theme;
  products: Product[];
};

export const getServerSideProps: GetServerSideProps<Props> = async ({
  req,
  res,
}) => {
  const cookieString = req.headers.cookie ?? "";
  const themeId = readCookie(COOKIE_NAME, cookieString);
  const theme = THEMES.find((t) => t.id === themeId) ?? getRandomTheme();

  if (!themeId) {
    res.setHeader(
      "Set-Cookie",
      `${COOKIE_NAME}=${theme.id}; Path=/; Max-Age=86400; SameSite=Lax`,
    );
  }

  const products = await fetchProducts();

  return { props: { theme, products } };
};

export default function StorePage({ theme, products }: Props) {
  return (
    <div data-theme={theme.id} className="min-h-screen bg-bg font-body">
      <Head>
        <title>{`${theme.name} Store`}</title>
        <meta name="description" content={`${theme.name} product store`} />
      </Head>
      <div className="page-container">
        <StoreHeader theme={theme} />
        <main>
          <ProductGrid products={products} theme={theme} />
        </main>
      </div>
    </div>
  );
}
