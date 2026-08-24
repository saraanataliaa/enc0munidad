import { getPartner } from '@/lib/db';
import RegistrationForm from './RegistrationForm';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function JoinPage({ searchParams }: { searchParams: { partner?: string } }) {
  const partnerId = searchParams.partner;
  const partner = partnerId ? getPartner(partnerId) : null;

  return (
    <div className="min-h-screen bg-comun-green flex flex-col justify-center py-12 px-6 lg:px-8 font-sans">
      
      {/* Top Navbar Simulation */}
      <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center">
        <Link href="/" className="text-3xl font-bold text-comun-lime tracking-tight">común</Link>
        <div className="hidden sm:flex gap-6 text-white font-medium text-sm">
          <span>Pay anyone</span>
          <span>Send abroad</span>
          <span>Debit card</span>
          <span>Mía</span>
        </div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md mt-12">
        {partner ? (
          <div className="text-center mb-8">
            <div 
              className="mx-auto w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-xl mb-6 border-4 border-white/10 overflow-hidden"
              style={{ backgroundColor: partner.brandColor }}
            >
              {partner.logo.startsWith('data:image') || partner.logo.startsWith('/') ? (
                <img src={partner.logo} alt={`${partner.name} logo`} className="w-full h-full object-cover" />
              ) : (
                partner.logo
              )}
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              You&apos;ve been invited by <br/> <span className="text-comun-lime">{partner.name}</span>
            </h2>
            <p className="mt-3 text-base text-gray-300">
              Común helps people move money, receive support, and build financial access across borders. Join today.
            </p>
          </div>
        ) : (
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-comun-lime mb-4 tracking-tight">común</h2>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Create your account
            </h2>
          </div>
        )}

        <div className="bg-white py-10 px-8 shadow-2xl rounded-[32px] sm:px-10">
          <RegistrationForm partnerId={partner?.id} />
        </div>
      </div>
    </div>
  );
}
