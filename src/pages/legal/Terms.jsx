import React from 'react';
import LegalLayout from './LegalLayout';
import { LEGAL_PAGES } from './legalData';

const Terms = () => <LegalLayout {...LEGAL_PAGES.terms} />;
export default Terms;