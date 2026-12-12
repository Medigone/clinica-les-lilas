import React from 'react';
import LegalPage from './LegalPage';
import { POLITICA_COOKIES } from '../legal/legalTexts';
import { ROUTES } from '../routes';

const PoliticaCookies = () => (
  <LegalPage metaKey="politiqueCookies" navKey="politiqueCookies" path={ROUTES.POLITIQUE_COOKIES} blocks={POLITICA_COOKIES} />
);

export default PoliticaCookies;
