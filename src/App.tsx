
import { useState, useEffect } from "react";

import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import { Main } from "./components/Main/Main";
import { GlobalStyle } from "./styles/global";
import { Analytics } from "@vercel/analytics/react";
import { SplashScreen } from "./components/SplashScreen/SplashScreen";

import "react-toastify/dist/ReactToastify.css";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = isLoading ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isLoading]);

  return (
    <>
      <GlobalStyle />

      {/* Konten utama langsung dirender */}
      <Header />
      <Main />
      <Footer />

      <Analytics />

      {/* Splash Screen hanya menjadi overlay */}
      {isLoading && (
        <SplashScreen onFinish={() => setIsLoading(false)} />
      )}
    </>
  );
}

export default App;
