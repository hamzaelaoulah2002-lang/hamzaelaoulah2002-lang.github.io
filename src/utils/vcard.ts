import { SITE_CONFIG } from '../config/site';

export function buildContactVCard(portfolioUrl?: string): string {
  const url = portfolioUrl || SITE_CONFIG.productionUrl;
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:EL-AOULA;Hamza;;;',
    `FN:${SITE_CONFIG.fullName}`,
    `ORG:${SITE_CONFIG.institution}`,
    'TITLE:Eleve Ingenieur - Genie Electrique & Energies Renouvelables (PFE Fev. 2027)',
    `TEL;TYPE=CELL,VOICE:${SITE_CONFIG.contact.phoneRaw}`,
    `EMAIL;TYPE=INTERNET:${SITE_CONFIG.contact.email}`,
    `URL:${url}`,
    `URL;TYPE=LinkedIn:${SITE_CONFIG.contact.linkedin}`,
    `ADR;TYPE=HOME:;;Mohammedia;;;Maroc`,
    'END:VCARD',
  ].join('\r\n');
}
