'use server';

import { getDb, saveDb, Referral } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function updatePartnerBranding(
  partnerId: string,
  name: string,
  logo: string,
  brandColor: string
) {
  const db = getDb();
  const partnerIndex = db.partners.findIndex((p) => p.id === partnerId);
  if (partnerIndex > -1) {
    db.partners[partnerIndex] = {
      ...db.partners[partnerIndex],
      name,
      logo,
      brandColor,
    };
    saveDb(db);
    revalidatePath(`/partner/${partnerId}`);
    revalidatePath(`/admin`);
    revalidatePath(`/join`);
  }
}

export async function registerReferredUser(
  partnerId: string,
  userName: string,
  userEmail: string,
  countryOfOrigin?: string,
  preferredLanguage?: 'en' | 'es'
) {
  const db = getDb();
  const partnerIndex = db.partners.findIndex((p) => p.id === partnerId);
  
  if (partnerIndex > -1) {
    // Update partner stats
    db.partners[partnerIndex].stats.referrals += 1;
    db.partners[partnerIndex].stats.registrations += 1;
    
    // Add referral
    const newReferral: Referral = {
      id: `ref-${Date.now()}`,
      partnerId,
      userName,
      userEmail,
      countryOfOrigin,
      preferredLanguage,
      status: 'Registered',
      createdAt: new Date().toISOString(),
    };
    
    db.referrals.push(newReferral);
    saveDb(db);
    
    revalidatePath(`/partner/${partnerId}`);
    revalidatePath(`/admin`);
    
    return newReferral.id;
  }
  throw new Error('Partner not found');
}

export async function simulateConversion(referralId: string) {
  const db = getDb();
  const referral = db.referrals.find((r) => r.id === referralId);
  
  if (referral && referral.status !== 'Converted') {
    referral.status = 'Converted';
    
    const partnerIndex = db.partners.findIndex((p) => p.id === referral.partnerId);
    if (partnerIndex > -1) {
      db.partners[partnerIndex].stats.conversions += 1;
      db.partners[partnerIndex].stats.rewards += 50; // $50 reward per conversion
    }
    
    saveDb(db);
    revalidatePath(`/partner/${referral.partnerId}`);
    revalidatePath(`/admin`);
  }
}
