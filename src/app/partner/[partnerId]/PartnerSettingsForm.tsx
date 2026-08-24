'use client';

import { useState } from 'react';
import { updatePartnerBranding } from '@/app/actions';
import { Partner } from '@/lib/db';

export default function PartnerSettingsForm({ partner }: { partner: Partner }) {
  const [name, setName] = useState(partner.name);
  const [logo, setLogo] = useState(partner.logo);
  const [brandColor, setBrandColor] = useState(partner.brandColor);
  const [isSaving, setIsSaving] = useState(false);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await updatePartnerBranding(partner.id, name, logo, brandColor);
    setIsSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-bold text-gray-900 mb-1.5">Organization Name</label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm focus:ring-comun-green focus:border-comun-green font-medium"
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-gray-900 mb-1.5">Logo</label>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center border border-gray-200 bg-gray-50 overflow-hidden shrink-0 text-2xl">
            {logo.startsWith('data:image') || logo.startsWith('/') ? (
              <img src={logo} alt="Logo preview" className="w-full h-full object-cover" />
            ) : (
              logo
            )}
          </div>
          <div className="flex-1">
            <input 
              type="file" 
              accept="image/*"
              onChange={handleLogoUpload}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-comun-green file:text-white hover:file:bg-comun-dark transition"
            />
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-2">Upload a PNG or JPG (or type an emoji if you prefer).</p>
      </div>
      <div>
        <label className="block text-sm font-bold text-gray-900 mb-1.5">Brand Color</label>
        <div className="flex gap-3">
          <input 
            type="color" 
            value={brandColor} 
            onChange={(e) => setBrandColor(e.target.value)}
            className="h-12 w-12 border border-gray-200 rounded-xl cursor-pointer"
          />
          <input 
            type="text" 
            value={brandColor} 
            onChange={(e) => setBrandColor(e.target.value)}
            className="flex-1 border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 text-sm uppercase focus:ring-comun-green focus:border-comun-green font-medium"
          />
        </div>
      </div>
      <button 
        type="submit" 
        disabled={isSaving}
        className="w-full bg-gray-900 text-white font-bold py-4 rounded-[20px] text-sm hover:bg-gray-800 transition shadow-sm mt-4 disabled:opacity-50"
      >
        {isSaving ? 'Saving...' : 'Save Changes'}
      </button>
    </form>
  );
}
