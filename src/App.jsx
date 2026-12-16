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
    const isEn = i18nInstance.language?.startsWith("en");
    const langCode = isEn ? "en" : "pt-BR";
    const pageUrl = `https://higor-milani.dev/${langCode}`;
    const seoTitle = t("seo.title");
    const seoDescription = t("seo.description");

    document.documentElement.lang = langCode;
    document.title = seoTitle;

    const setMeta = (selector, value) => {
      const el = document.querySelector(selector);
      if (el && value) el.setAttribute("content", value);
    };

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", pageUrl);

    setMeta('meta[name="description"]', seoDescription);
    setMeta('meta[property="og:title"]', seoTitle);
    setMeta('meta[property="og:description"]', seoDescription);
    setMeta('meta[property="og:url"]', pageUrl);
    setMeta('meta[property="og:locale"]', isEn ? "en_US" : "pt_BR");
    setMeta('meta[name="twitter:title"]', seoTitle);
    setMeta('meta[name="twitter:description"]', seoDescription);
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
