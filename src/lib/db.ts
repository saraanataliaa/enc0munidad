import fs from 'fs';
import path from 'path';

export type Partner = {
  id: string;
  name: string;
  type: string;
  region: string;
  logo: string;
  brandColor: string;
  stats: {
    referrals: number;
    registrations: number;
    conversions: number;
    rewards: number;
  };
};

export type Referral = {
  id: string;
  partnerId: string;
  userName: string;
  userEmail: string;
  countryOfOrigin?: string;
  preferredLanguage?: 'en' | 'es';
  status: 'Registered' | 'Converted';
  createdAt: string;
};

export type Database = {
  partners: Partner[];
  referrals: Referral[];
};

const DB_PATH = path.join(process.cwd(), 'src', 'lib', 'data.json');

export function getDb(): Database {
  const data = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(data);
}

export function saveDb(db: Database) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

export function getPartners(): Partner[] {
  return getDb().partners;
}

export function getPartner(id: string): Partner | undefined {
  return getDb().partners.find((p) => p.id === id);
}

export function getReferrals(): Referral[] {
  return getDb().referrals;
}

export function getReferralsForPartner(partnerId: string): Referral[] {
  return getDb().referrals.filter((r) => r.partnerId === partnerId);
}
