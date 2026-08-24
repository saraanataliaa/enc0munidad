import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-comun-green flex flex-col justify-center py-12 px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <h1 className="text-5xl font-bold text-comun-lime mb-2 tracking-tight">común</h1>
        <h2 className="text-2xl font-bold text-white mb-2">Partner Referral Prototype</h2>
        <p className="text-gray-300 mb-10">Select an experience to test the workflow.</p>
        
        <div className="space-y-4">
          <Link href="/admin" className="block w-full bg-white/10 border border-white/20 text-white font-medium py-4 px-6 rounded-2xl hover:bg-white/20 transition shadow-sm text-left backdrop-blur-sm">
            <div className="font-bold text-lg text-comun-lime">Admin Dashboard</div>
            <div className="text-sm text-gray-300 font-normal mt-1">View all partners and program metrics</div>
          </Link>
          
          <Link href="/partner/101" className="block w-full bg-white/10 border border-white/20 text-white font-medium py-4 px-6 rounded-2xl hover:bg-white/20 transition shadow-sm text-left backdrop-blur-sm">
            <div className="font-bold text-lg text-comun-lime">Partner Portal</div>
            <div className="text-sm text-gray-300 font-normal mt-1">View partner dashboard and generate links</div>
          </Link>
          
          <Link href="/join?partner=101" className="block w-full bg-white/10 border border-white/20 text-white font-medium py-4 px-6 rounded-2xl hover:bg-white/20 transition shadow-sm text-left backdrop-blur-sm">
            <div className="font-bold text-lg text-comun-lime">User Registration</div>
            <div className="text-sm text-gray-300 font-normal mt-1">Experience the referred user flow</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
