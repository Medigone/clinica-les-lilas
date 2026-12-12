import React from 'react';
import { useLanguageStore } from '../store/languageStore';
import PageHead from '../components/PageHead';
import HeroBlock from '../components/HeroBlock';
import LegalDocument from '../components/LegalDocument';
import { LAST_UPDATE } from '../legal/legalTexts';

/**
 * Page légale générique : titre traduit, texte juridique en espagnol (version validée).
 * metaKey : clé dans meta.* et navigation.* des fichiers de langue.
 */
const LegalPage = ({ metaKey, navKey, path, blocks }) => {
  const { t } = useLanguageStore();

  return (
    <>
      <PageHead title={t(`meta.${metaKey}.title`)} description={t(`meta.${metaKey}.description`)} path={path} />

      <HeroBlock imageSrc="/assets/about-bg.png" h1={t(`navigation.${navKey}`)} subtitle={LAST_UPDATE} showCta={false} compact />

      <section className="pt-6 md:pt-8 pb-24 md:pb-32 px-6 md:px-12 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl bg-white border border-gray-100 shadow-sm p-6 md:p-10">
            <LegalDocument blocks={blocks} />
            <div className="mt-8 pt-6 border-t border-gray-100 text-xs text-text/40 leading-relaxed">
              CLINICA LES LILAS SL — NIF B23818909 — Avinguda Diagonal, 4 Bajo, 03550 Sant Joan (Alacant), España
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LegalPage;
