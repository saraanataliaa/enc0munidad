import { getPartner, getReferralsForPartner } from '@/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PartnerSettingsForm from './PartnerSettingsForm';
import ReferralLinkCopy from './ReferralLinkCopy';

export const dynamic = 'force-dynamic';

export default function PartnerPortal({ params }: { params: { partnerId: string } }) {
  const partner = getPartner(params.partnerId);
  
  if (!partner) {
    notFound();
  }
  
  const referrals = getReferralsForPartner(partner.id);
  const convRate = partner.stats.referrals > 0 
    ? Math.round((partner.stats.conversions / partner.stats.referrals) * 100) 
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 pb-12 font-sans">
      <div 
        className="h-40 w-full"
        style={{ backgroundColor: partner.brandColor }}
      />
      <div className="max-w-5xl mx-auto px-6 -mt-16">
        <div className="bg-white rounded-[32px] shadow-sm border border-gray-100 p-8 flex flex-col md:flex-row items-center md:items-end justify-between gap-6 relative">
          <div className="absolute top-6 right-8">
             <Link href="/admin" className="text-comun-green font-semibold hover:underline text-sm bg-gray-50 px-4 py-2 rounded-xl">
               ← Back to Admin
             </Link>
          </div>
          <div className="flex flex-col md:flex-row items-center md:items-end gap-6 text-center md:text-left">
            <div className="w-28 h-28 bg-white rounded-3xl flex items-center justify-center text-6xl shadow-xl border-4 border-white shrink-0 overflow-hidden">
              {partner.logo.startsWith('data:image') || partner.logo.startsWith('/') ? (
                <img src={partner.logo} alt={`${partner.name} logo`} className="w-full h-full object-cover" />
              ) : (
                partner.logo
              )}
            </div>
            <div className="mb-2">
              <h1 className="text-4xl font-black text-gray-900 tracking-tight">{partner.name}</h1>
              <p className="text-gray-500 capitalize font-medium mt-1">Partner Portal • {partner.type}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 tracking-tight">Your Referral Link</h2>
              <ReferralLinkCopy partnerId={partner.id} />
              <p className="text-sm text-gray-500 mt-4 font-medium">
                Share this link with your community. When they register and convert, you earn rewards.
              </p>
            </section>

            <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Referrals</p>
                <p className="text-3xl font-black text-gray-900 mt-2 tracking-tight">{partner.stats.referrals}</p>
              </div>
              <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Registrations</p>
                <p className="text-3xl font-black text-gray-900 mt-2 tracking-tight">{partner.stats.registrations}</p>
              </div>
              <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Conversions</p>
                <p className="text-3xl font-black text-gray-900 mt-2 tracking-tight">{partner.stats.conversions}</p>
              </div>
              <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
                <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Rate</p>
                <p className="text-3xl font-black text-gray-900 mt-2 tracking-tight">{convRate}%</p>
              </div>
            </section>

            <section className="bg-white rounded-[32px] shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-900 tracking-tight">Recent Referrals</h2>
              </div>
              {referrals.length === 0 ? (
                <div className="p-12 text-center text-gray-500 font-medium">
                  No referrals yet. Share your link to get started!
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                      <tr>
                        <th className="px-8 py-4">Name</th>
                        <th className="px-8 py-4">Date</th>
                        <th className="px-8 py-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {referrals.map((ref) => (
                        <tr key={ref.id} className="text-sm font-medium">
                          <td className="px-8 py-5 text-gray-900">{ref.userName}</td>
                          <td className="px-8 py-5 text-gray-500">
                            {new Date(ref.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-8 py-5">
                            <span className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                              ref.status === 'Converted' 
                                ? 'bg-comun-lime/40 text-comun-dark' 
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {ref.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>

          <div className="space-y-8">
            <section className="bg-comun-green p-8 rounded-[32px] shadow-xl text-center text-white">
              <p className="text-sm text-comun-lime font-bold uppercase tracking-wider">Total Rewards Earned</p>
              <p className="text-5xl font-black mt-4 tracking-tight">${partner.stats.rewards.toLocaleString()}</p>
              <button className="mt-8 w-full bg-comun-lime text-comun-dark font-bold py-4 rounded-[20px] hover:brightness-95 transition shadow-sm">
                Withdraw Funds
              </button>
            </section>

            <section className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 tracking-tight">Branding Settings</h2>
              <PartnerSettingsForm partner={partner} />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
