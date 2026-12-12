import React from 'react';
import LegalPage from './LegalPage';
import { POLITICA_PRIVACIDAD } from '../legal/legalTexts';
import { ROUTES } from '../routes';

const PoliticaPrivacidad = () => (
  <LegalPage
    metaKey="politiqueConfidentialite"
    navKey="politiqueConfidentialite"
    path={ROUTES.POLITIQUE_CONFIDENTIALITE}
    blocks={POLITICA_PRIVACIDAD}
  />
);

export default PoliticaPrivacidad;
