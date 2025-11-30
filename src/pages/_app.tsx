import type { AppProps } from 'next/app';
import '../styles/globals.css';
import { NextPageWithLayout } from './page.d';

interface AppPropsWithLayout extends AppProps {
  Component: NextPageWithLayout;
}

function MyApp({ Component, pageProps }: AppPropsWithLayout) {
  // Log to check if getLayout is correctly accessed
  console.log('Rendering Component:', Component.name);

  const getLayout = Component.getLayout || ((page) => page);

  // Log the page to see what is being passed to getLayout
  console.log('Page being rendered with layout:', getLayout);

  return getLayout(<Component {...pageProps} />);
}

export default MyApp;
