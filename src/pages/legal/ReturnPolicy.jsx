import React from 'react';
import LegalLayout from './LegalLayout';
import { LEGAL_PAGES } from './legalData';

const ReturnPolicy = () => <LegalLayout {...LEGAL_PAGES.return} />;
export default ReturnPolicy;