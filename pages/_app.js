import PortfolioThemeProvider from "../components/PortfolioThemeProvider";

// Styles
import "../styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <PortfolioThemeProvider>
      <Component {...pageProps} />
    </PortfolioThemeProvider>
  );
}
