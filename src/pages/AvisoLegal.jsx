import React from 'react';
import LegalPage from './LegalPage';
import { AVISO_LEGAL } from '../legal/legalTexts';
import { ROUTES } from '../routes';

const AvisoLegal = () => (
  <LegalPage metaKey="mentionsLegales" navKey="mentionsLegales" path={ROUTES.MENTIONS_LEGALES} blocks={AVISO_LEGAL} />
);

export default AvisoLegal;
