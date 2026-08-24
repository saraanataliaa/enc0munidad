import { getPartners } from '@/lib/db';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

type SearchParams = {
  query?: string;
  type?: string;
  region?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
};

export default function AdminDashboard({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  const partners = getPartners();
  const query = (searchParams?.query ?? '').trim().toLowerCase();
  const typeFilter = searchParams?.type ?? 'all';
  const regionFilter = searchParams?.region ?? 'all';
  const sortBy = searchParams?.sortBy ?? 'rewards';
  const sortOrder = searchParams?.sortOrder ?? 'desc';

  const uniqueTypes = Array.from(new Set(partners.map((partner) => partner.type))).sort();
  const uniqueRegions = Array.from(new Set(partners.map((partner) => partner.region))).sort();

  const filteredPartners = partners.filter((partner) => {
    const matchesQuery =
      query.length === 0 ||
      `${partner.name} ${partner.type} ${partner.region}`.toLowerCase().includes(query);
    const matchesType = typeFilter === 'all' || partner.type === typeFilter;
    const matchesRegion = regionFilter === 'all' || partner.region === regionFilter;

    return matchesQuery && matchesType && matchesRegion;
  });

  const sortedPartners = [...filteredPartners].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'referrals':
        comparison = a.stats.referrals - b.stats.referrals;
        break;
      case 'registrations':
        comparison = a.stats.registrations - b.stats.registrations;
        break;
      case 'conversions':
        comparison = a.stats.conversions - b.stats.conversions;
        break;
      case 'rewards':
        comparison = a.stats.rewards - b.stats.rewards;
        break;
      case 'convRate':
        comparison =
          (a.stats.referrals > 0 ? (a.stats.conversions / a.stats.referrals) * 100 : 0) -
          (b.stats.referrals > 0 ? (b.stats.conversions / b.stats.referrals) * 100 : 0);
        break;
      default:
        comparison = a.stats.rewards - b.stats.rewards;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });

  const totalReferrals = sortedPartners.reduce((sum, p) => sum + p.stats.referrals, 0);
  const totalRegistrations = sortedPartners.reduce((sum, p) => sum + p.stats.registrations, 0);
  const totalConversions = sortedPartners.reduce((sum, p) => sum + p.stats.conversions, 0);
  const totalRewards = sortedPartners.reduce((sum, p) => sum + p.stats.rewards, 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-12">
      <header className="bg-comun-green text-white px-8 py-6 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-3xl font-bold text-comun-lime tracking-tight">común</Link>
            <span className="text-gray-300 font-medium border-l border-white/20 pl-4">Admin Dashboard</span>
          </div>
          <Link href="/" className="text-sm font-medium text-white hover:text-comun-lime transition">
            Exit to Home
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto space-y-8 mt-8 px-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Program Overview</h1>
          <p className="text-gray-500 mt-1 text-sm font-medium">Manage and track your partner referral network.</p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Total Referrals</p>
            <p className="text-4xl font-black text-gray-900 mt-2 tracking-tight">{totalReferrals}</p>
          </div>
          <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Total Registrations</p>
            <p className="text-4xl font-black text-gray-900 mt-2 tracking-tight">{totalRegistrations}</p>
          </div>
          <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Total Conversions</p>
            <p className="text-4xl font-black text-gray-900 mt-2 tracking-tight">{totalConversions}</p>
          </div>
          <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100 bg-gradient-to-br from-comun-green to-comun-dark text-white">
            <p className="text-sm text-comun-lime font-bold uppercase tracking-wider">Total Rewards Paid</p>
            <p className="text-4xl font-black text-white mt-2 tracking-tight">${totalRewards.toLocaleString()}</p>
          </div>
        </section>

        <section className="bg-white rounded-[24px] shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">Partners Network</h2>
              <p className="text-sm text-gray-500 mt-1">
                Showing {sortedPartners.length} of {partners.length} partners
              </p>
            </div>

            <form method="get" action="/admin" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3 w-full xl:max-w-4xl">
              <label className="flex flex-col text-xs font-bold uppercase tracking-wider text-gray-500">
                Search
                <input
                  name="query"
                  defaultValue={searchParams?.query ?? ''}
                  placeholder="Partner name"
                  className="mt-1 border border-gray-200 rounded-xl bg-gray-50 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-comun-lime"
                />
              </label>

              <label className="flex flex-col text-xs font-bold uppercase tracking-wider text-gray-500">
                Type
                <select
                  name="type"
                  defaultValue={typeFilter}
                  className="mt-1 border border-gray-200 rounded-xl bg-gray-50 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-comun-lime"
                >
                  <option value="all">All types</option>
                  {uniqueTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col text-xs font-bold uppercase tracking-wider text-gray-500">
                Region
                <select
                  name="region"
                  defaultValue={regionFilter}
                  className="mt-1 border border-gray-200 rounded-xl bg-gray-50 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-comun-lime"
                >
                  <option value="all">All regions</option>
                  {uniqueRegions.map((region) => (
                    <option key={region} value={region}>
                      {region}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col text-xs font-bold uppercase tracking-wider text-gray-500">
                Sort by
                <select
                  name="sortBy"
                  defaultValue={sortBy}
                  className="mt-1 border border-gray-200 rounded-xl bg-gray-50 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-comun-lime"
                >
                  <option value="rewards">Rewards</option>
                  <option value="referrals">Referrals</option>
                  <option value="registrations">Registrations</option>
                  <option value="conversions">Conversions</option>
                  <option value="convRate">Conversion rate</option>
                  <option value="name">Name</option>
                </select>
              </label>

              <div className="flex flex-col gap-2">
                <label className="flex flex-col text-xs font-bold uppercase tracking-wider text-gray-500">
                  Order
                  <select
                    name="sortOrder"
                    defaultValue={sortOrder}
                    className="mt-1 border border-gray-200 rounded-xl bg-gray-50 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-comun-lime"
                  >
                    <option value="desc">Highest first</option>
                    <option value="asc">Lowest first</option>
                  </select>
                </label>
                <Link
                  href="/admin"
                  className="inline-flex items-center justify-center mt-1 rounded-xl border border-gray-200 text-gray-700 px-3 py-2 text-xs font-bold uppercase tracking-wider hover:bg-gray-50 transition"
                >
                  Clear
                </Link>
              </div>
            </form>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Partner</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4 text-right">Region</th>
                  <th className="px-6 py-4 text-right">Referrals</th>
                  <th className="px-6 py-4 text-right">Registrations</th>
                  <th className="px-6 py-4 text-right">Conversions</th>
                  <th className="px-6 py-4 text-right">Conv. Rate</th>
                  <th className="px-6 py-4 text-right">Rewards</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm font-medium">
                {sortedPartners.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-6 py-12 text-center text-gray-500">
                      No partners match the current filters.
                    </td>
                  </tr>
                ) : (
                  sortedPartners.map((partner) => {
                    const convRate = partner.stats.referrals > 0
                      ? Math.round((partner.stats.conversions / partner.stats.referrals) * 100)
                      : 0;

                    return (
                      <tr key={partner.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-10 h-10 flex items-center justify-center rounded-xl shadow-sm text-xl border border-gray-100 overflow-hidden shrink-0"
                              style={{ backgroundColor: partner.brandColor }}
                            >
                              {partner.logo.startsWith('data:image') || partner.logo.startsWith('/') ? (
                                <img src={partner.logo} alt={`${partner.name} logo`} className="w-full h-full object-cover" />
                              ) : (
                                partner.logo
                              )}
                            </div>
                            <span className="font-bold text-gray-900 text-base tracking-tight">{partner.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-500 capitalize">{partner.type}</td>
                        <td className="px-6 py-4 text-right text-gray-500">{partner.region}</td>
                        <td className="px-6 py-4 text-right text-gray-900">{partner.stats.referrals}</td>
                        <td className="px-6 py-4 text-right text-gray-900">{partner.stats.registrations}</td>
                        <td className="px-6 py-4 text-right text-gray-900">{partner.stats.conversions}</td>
                        <td className="px-6 py-4 text-right text-gray-900">{convRate}%</td>
                        <td className="px-6 py-4 text-right font-bold text-comun-green">${partner.stats.rewards.toLocaleString()}</td>
                        <td className="px-6 py-4 text-right">
                          <Link href={`/partner/${partner.id}`} className="text-comun-green bg-comun-lime/30 hover:bg-comun-lime px-3 py-1.5 rounded-lg transition font-bold text-xs">
                            Portal →
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
