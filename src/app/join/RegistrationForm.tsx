'use client';

import { useState } from 'react';
import { registerReferredUser, simulateConversion } from '@/app/actions';
import Link from 'next/link';

type Language = 'en' | 'es';

const countryOptions = [
  'Argentina',
  'Bolivia',
  'Brazil',
  'Canada',
  'Chile',
  'Colombia',
  'Costa Rica',
  'Cuba',
  'Dominican Republic',
  'Ecuador',
  'El Salvador',
  'Guatemala',
  'Honduras',
  'Mexico',
  'Nicaragua',
  'Panama',
  'Paraguay',
  'Peru',
  'Puerto Rico',
  'Spain',
  'United States',
  'Uruguay',
  'Venezuela',
  'Other',
];

const content: Record<Language, { languageLabel: string; aboutTitle: string; aboutDescription: string; fullName: string; email: string; countryLabel: string; phone: string; password: string; submit: string; submitting: string; terms: string; successTitle: string; successDescription: string; actionLabel: string; successBadge: string; viewPartner: string; viewAdmin: string; } > = {
  en: {
    languageLabel: 'Language',
    aboutTitle: 'What is Común?',
    aboutDescription:
      'Común is a digital wallet and money movement platform that helps people send, receive, and manage funds across borders with confidence and ease.',
    fullName: 'Full Name',
    email: 'Email address',
    countryLabel: 'Country of origin',
    phone: 'Phone Number',
    password: 'Password',
    submit: 'Create Account',
    submitting: 'Creating account...',
    terms: 'By clicking "Create Account", you agree to our Terms of Service and Privacy Policy.',
    successTitle: 'Registration Successful!',
    successDescription: 'Your account has been created. The partner&apos;s dashboard has been updated.',
    actionLabel: 'Simulate Conversion (Fund Account)',
    successBadge: 'Conversion Simulated! The partner has earned a reward.',
    viewPartner: 'View Partner Dashboard',
    viewAdmin: 'View Admin Dashboard',
  },
  es: {
    languageLabel: 'Idioma',
    aboutTitle: '¿Qué es Común?',
    aboutDescription:
      'Común es una billetera digital y una plataforma de envío de dinero que ayuda a las personas a enviar, recibir y administrar fondos a través de fronteras con confianza y facilidad.',
    fullName: 'Nombre completo',
    email: 'Correo electrónico',
    countryLabel: 'País de origen',
    phone: 'Número de teléfono',
    password: 'Contraseña',
    submit: 'Crear cuenta',
    submitting: 'Creando cuenta...',
    terms: 'Al hacer clic en "Crear cuenta", aceptas nuestros Términos de Servicio y Política de Privacidad.',
    successTitle: '¡Registro exitoso!',
    successDescription: 'Tu cuenta ha sido creada. El panel del socio se ha actualizado.',
    actionLabel: 'Simular conversión (fondos)',
    successBadge: '¡Conversión simulada! El socio ha ganado una recompensa.',
    viewPartner: 'Ver panel del socio',
    viewAdmin: 'Ver panel de administrador',
  },
};

export default function RegistrationForm({ partnerId }: { partnerId?: string }) {
  const [language, setLanguage] = useState<Language>('en');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryOfOrigin, setCountryOfOrigin] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [referralId, setReferralId] = useState<string | null>(null);
  const [isConverted, setIsConverted] = useState(false);

  const copy = content[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerId) {
      alert('No partner ID found in URL. Registration works, but no referral is tracked.');
      return;
    }
    
    setIsSubmitting(true);
    try {
      const newRefId = await registerReferredUser(partnerId, name, email, countryOfOrigin, language);
      setReferralId(newRefId);
    } catch (error) {
      console.error(error);
      alert('Failed to register.');
    }
    setIsSubmitting(false);
  };

  const handleSimulateConversion = async () => {
    if (referralId) {
      await simulateConversion(referralId);
      setIsConverted(true);
    }
  };

  if (referralId) {
    return (
      <div className="text-center space-y-6">
        <div className="w-16 h-16 bg-comun-lime rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <svg className="w-8 h-8 text-comun-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 tracking-tight">{copy.successTitle}</h3>
        <p className="text-base text-gray-500">
          {copy.successDescription}
        </p>
        
        <div className="pt-6 border-t border-gray-100">
          <h4 className="text-sm font-medium text-gray-900 mb-3">Prototype Action</h4>
          {!isConverted ? (
            <button 
              onClick={handleSimulateConversion}
              className="w-full bg-comun-lime text-comun-dark font-bold py-4 rounded-[20px] hover:brightness-95 transition shadow-sm"
            >
              {copy.actionLabel}
            </button>
          ) : (
            <div className="p-4 bg-green-50 border border-green-200 rounded-[20px] text-green-800 text-sm font-medium">
              {copy.successBadge}
            </div>
          )}
        </div>
        
        <div className="pt-4 text-sm font-medium">
          <Link href={`/partner/${partnerId}`} className="text-comun-green hover:underline">
            {copy.viewPartner}
          </Link>
          <span className="mx-2 text-gray-300">|</span>
          <Link href="/admin" className="text-comun-green hover:underline">
            {copy.viewAdmin}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-3">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-bold uppercase tracking-wide text-gray-500">{copy.languageLabel}</span>
          <div className="inline-flex rounded-full bg-white p-1 shadow-sm border border-gray-200">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${language === 'en' ? 'bg-comun-green text-white' : 'text-gray-600'}`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('es')}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${language === 'es' ? 'bg-comun-green text-white' : 'text-gray-600'}`}
            >
              ES
            </button>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-white p-3 text-left shadow-sm border border-gray-100">
          <p className="text-xs font-bold uppercase tracking-wide text-comun-green">{copy.aboutTitle}</p>
          <p className="mt-2 text-sm text-gray-600 leading-6">{copy.aboutDescription}</p>
        </div>
      </div>

      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-gray-900">{copy.fullName}</label>
        <div className="mt-1.5">
          <input 
            id="name" 
            type="text" 
            required 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 text-sm focus:ring-comun-green focus:border-comun-green transition-colors" 
            placeholder={language === 'es' ? 'María García' : 'Maria Garcia'}
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-gray-900">{copy.email}</label>
        <div className="mt-1.5">
          <input 
            id="email" 
            type="email" 
            required 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 text-sm focus:ring-comun-green focus:border-comun-green transition-colors" 
            placeholder={language === 'es' ? 'maria@example.com' : 'maria@example.com'}
          />
        </div>
      </div>

      <div>
        <label htmlFor="countryOfOrigin" className="block text-sm font-semibold text-gray-900">{copy.countryLabel}</label>
        <div className="mt-1.5">
          <select
            id="countryOfOrigin"
            value={countryOfOrigin}
            onChange={(e) => setCountryOfOrigin(e.target.value)}
            required
            className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 text-sm focus:ring-comun-green focus:border-comun-green transition-colors"
          >
            <option value="">{language === 'es' ? 'Selecciona un país' : 'Select a country'}</option>
            {countryOptions.map((country) => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div>
        <label htmlFor="phone" className="block text-sm font-semibold text-gray-900">{copy.phone}</label>
        <div className="mt-1.5">
          <input 
            id="phone" 
            type="tel" 
            required 
            className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 text-sm focus:ring-comun-green focus:border-comun-green transition-colors" 
            placeholder="(555) 123-4567"
          />
        </div>
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-semibold text-gray-900">{copy.password}</label>
        <div className="mt-1.5">
          <input 
            id="password" 
            type="password" 
            required 
            className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3.5 text-sm focus:ring-comun-green focus:border-comun-green transition-colors" 
            placeholder="••••••••"
          />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isSubmitting}
        className="w-full bg-comun-lime text-comun-dark font-bold py-4 rounded-[20px] hover:brightness-95 transition shadow-sm mt-6 disabled:opacity-50"
      >
        {isSubmitting ? copy.submitting : copy.submit}
      </button>
      
      <p className="text-center text-xs text-gray-500 mt-6 font-medium">
        {copy.terms}
      </p>
    </form>
  );
}
