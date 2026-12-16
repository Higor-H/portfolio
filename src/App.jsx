import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useTranslation, I18nextProvider } from "react-i18next";
import { useEffect } from "react";
import i18n, { normalizeLang } from "./i18n";

import Portfolio from "./pages/Portfolio";

const RootRedirect = () => {
  const { i18n: i18nInstance } = useTranslation();
  const location = useLocation();
  const target = i18nInstance.language?.startsWith("en") ? "en" : "pt-BR";
  return <Navigate to={`/${target}${location.hash || ""}`} replace />;
};

// Wrapper para sincronizar i18n com a URL (/pt-BR ou /en)
const LanguageWrapper = ({ children }) => {
  const { i18n: i18nInstance, t } = useTranslation();
  const location = useLocation();
  const rawSeg = location.pathname.split("/")[1] || "";
  const normalized = normalizeLang(rawSeg);

  useEffect(() => {
    if (normalized && normalized !== i18nInstance.language) {
      const changeLang = async () => {
        try {
          await i18nInstance.changeLanguage(normalized);
          localStorage.setItem("userLanguage", normalized);
        } catch (err) {
          console.error("Erro ao mudar idioma:", err);
        }
      };

      void changeLang();
    }
  }, [normalized, i18nInstance.language, i18nInstance]);

  useEffect(() => {
    document.documentElement.lang = i18nInstance.language?.startsWith("en")
      ? "en"
      : "pt-BR";
  }, [i18nInstance.language]);

  useEffect(() => {
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t("seo.description"));
    }
  }, [t, i18nInstance.language]);

  if (!normalized) {
    const fallback = i18nInstance.language?.startsWith("en") ? "en" : "pt-BR";
    return <Navigate to={`/${fallback}${location.hash || ""}`} replace />;
  }

  if (rawSeg !== normalized) {
    const restPath = location.pathname.slice(1 + rawSeg.length);
    return (
      <Navigate
        to={`/${normalized}${restPath}${location.search}${location.hash}`}
        replace
      />
    );
  }

  return children;
};

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Routes>
        {/* Rota raiz: Redireciona baseada na detecção do i18n */}
        <Route path="/" element={<RootRedirect />} />

        <Route
          path="/:lang/*"
          element={
            <LanguageWrapper>
              <Routes>
                <Route index element={<Portfolio />} />
                <Route path="*" element={<Portfolio />} />
              </Routes>
            </LanguageWrapper>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </I18nextProvider>
  );
}

export default App;
