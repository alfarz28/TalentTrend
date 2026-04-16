'use client';

import { useState } from 'react';
import { Search, MapPin, Briefcase, Loader2, Code2, ExternalLink, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Home() {
  const [keyword, setKeyword] = useState('Frontend Developer');
  const [location, setLocation] = useState('Indonesia');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<any>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword || !location) return;
    
    setLoading(true);
    setError('');
    setData(null);

    try {
      const res = await fetch(`http://localhost:3001/api/scrape?keyword=${encodeURIComponent(keyword)}&location=${encodeURIComponent(location)}`);
      if (!res.ok) {
        throw new Error('Failed to fetch data from API');
      }
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      setError(err.message || 'Error scraping data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#fafafa] text-black font-mono selection:bg-black selection:text-white pb-20">
      
      {/* Top Banner (Retro style) */}
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-12 flex flex-col gap-10">
        {/* Header */}
        <header className="flex flex-col items-start gap-4 border-l-8 border-black pl-6">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
            Tech Stack <br/>Analyzer
          </h1>
          <p className="font-bold max-w-2xl bg-black text-white px-2 py-1 uppercase text-sm">
            Scrape live job postings from LinkedInq
          </p>
        </header>

        {/* Search Form */}
        <section className="w-full">
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)] p-6 w-full">
            <h2 className="uppercase font-black text-xl mb-4 border-b-2 border-black pb-2">Initialize Query</h2>
            <form onSubmit={handleSearch} className="flex flex-col gap-4">
              
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <label className="uppercase text-xs font-bold mb-1 block">TARGET_ROLE:</label>
                  <div className="relative flex items-center border-2 border-black bg-white focus-within:ring-2 focus-within:ring-black focus-within:ring-offset-2">
                    <Briefcase className="absolute left-3 w-5 h-5" />
                    <input
                      type="text"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      placeholder="e.g. Frontend Developer"
                      className="w-full bg-transparent py-3 pl-10 pr-4 text-black placeholder:text-gray-400 focus:outline-none font-bold uppercase"
                      required
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <label className="uppercase text-xs font-bold mb-1 block">LOCATION:</label>
                  <div className="relative flex items-center border-2 border-black bg-white focus-within:ring-2 focus-within:ring-black focus-within:ring-offset-2">
                    <MapPin className="absolute left-3 w-5 h-5" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Indonesia"
                      className="w-full bg-transparent py-3 pl-10 pr-4 text-black placeholder:text-gray-400 focus:outline-none font-bold uppercase"
                      required
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 bg-black hover:bg-white hover:text-black hover:shadow-none text-white border-2 border-black font-black uppercase tracking-widest py-4 px-8 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[4px_4px_0px_rgba(0,0,0,1)] active:translate-y-1 active:translate-x-1 active:shadow-none"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                <span>{loading ? 'EXECUTING...' : 'RUN_ANALYSIS'}</span>
              </button>
            </form>
          </div>
        </section>

        {/* Error State */}
        {error && (
          <div className="p-4 bg-black text-white border-4 border-red-500 font-bold uppercase flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-500 shrink-0 animate-pulse" />
            <p>CRITICAL_ERROR: {error}</p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4 border-4 border-dashed border-black p-10 bg-white">
            <Loader2 className="w-16 h-16 animate-spin text-black" />
            <p className="uppercase font-bold tracking-widest text-center">
              Fetching intel... <br/>
              <span className="text-xs">Est. time: 30s. Standby.</span>
            </p>
          </div>
        )}

        {/* Results */}
        {data && !loading && (
          <div className="flex flex-col gap-12 w-full mt-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
            
            <div className="border-t-4 border-black w-full" />
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter bg-black text-white w-max px-4 py-2">
              ANALYSIS_REPORT
            </h2>

            {/* Analysis Chart & Tags */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Analysis Chart */}
              <div className="p-6 bg-white border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)]">
                <h2 className="text-xl font-black mb-6 uppercase border-b-2 border-black pb-2 flex items-center justify-between">
                  <span>Frequency_Matrix</span>
                  <span className="text-xs bg-black text-white px-2 py-1">TOP_SKILLS</span>
                </h2>
                <div className="h-[400px] w-full bg-gray-50 border-2 border-black p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.analysis.slice(0, 15)} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#000" vertical={false} />
                      <XAxis dataKey="keyword" stroke="#000" fontSize={10} fontWeight="bold" fontFamily="monospace" tickLine={false} axisLine={{strokeWidth: 2}} />
                      <YAxis stroke="#000" fontSize={12} fontWeight="bold" fontFamily="monospace" tickLine={false} axisLine={{strokeWidth: 2}} />
                      <Tooltip 
                        cursor={{ fill: '#e5e7eb' }}
                        contentStyle={{ backgroundColor: '#fff', borderColor: '#000', borderWidth: '4px', borderRadius: '0', color: '#000', fontWeight: 'bold', fontFamily: 'monospace', textTransform: 'uppercase' }}
                      />
                      <Bar dataKey="count" fill="#000" radius={[0, 0, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Tag Cloud */}
              <div className="p-6 bg-white border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)]">
                <h3 className="text-xl font-black uppercase mb-6 border-b-2 border-black pb-2">RAW_DATA_DUMP</h3>
                <div className="flex flex-wrap gap-3">
                  {data.analysis.map((item: any, i: number) => {
                    const isTop = i < 5;
                    return (
                      <div key={i} className={`px-3 py-1.5 border-2 flex items-center gap-2 text-sm uppercase font-bold
                        ${isTop ? 'bg-black text-white border-black' : 'bg-white text-black border-black hover:bg-gray-200'}`}>
                        <span>{item.keyword}</span>
                        <span className="opacity-70 text-xs text-mono bg-gray-300 px-1 text-black">[{item.count}]</span>
                      </div>
                    );
                  })}
                  {data.analysis.length === 0 && <p className="font-bold uppercase text-gray-400">NO_DATA_FOUND</p>}
                </div>
              </div>
            </div>

            {/* Scraped Jobs List */}
            <div className="p-6 bg-white border-4 border-black shadow-[8px_8px_0px_rgba(0,0,0,1)] mt-8">
                <div className="flex justify-between items-end border-b-4 border-black pb-4 mb-6">
                  <h2 className="text-2xl font-black uppercase">EXTRACTED_RECORDS</h2>
                  <p className="text-sm font-bold bg-black text-white px-2 py-1 uppercase hidden md:block">ENTRIES: {data.jobCount}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.jobs.map((job: any, i: number) => (
                    <a 
                      key={i} 
                      href={job.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col p-5 bg-white border-2 border-black hover:bg-black hover:text-white transition-colors group relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 bg-black text-white text-[10px] uppercase font-bold px-2 py-1 group-hover:bg-white group-hover:text-black border-b-2 border-l-2 border-black group-hover:border-white">
                        ID: {i.toString().padStart(3, '0')}
                      </div>

                      <h4 className="font-black text-lg uppercase leading-tight mb-2 pr-10">{job.title}</h4>
                      <div className="text-sm font-bold opacity-80 mb-6">{job.company}</div>
                      
                      <div className="flex items-center justify-between mt-auto pt-4 border-t-2 border-black border-dashed group-hover:border-white">
                         <div className="flex flex-col gap-1">
                            <span className="text-xs font-bold uppercase truncate max-w-[180px]">LOC: {job.location}</span>
                            <span className="text-[10px] font-bold bg-gray-200 text-black px-1 w-max">POSTED: {job.date}</span>
                         </div>
                         <ExternalLink className="w-5 h-5 flex-shrink-0" />
                      </div>
                      
                      {!job.scraped && (
                        <div className="absolute bottom-2 right-2 text-[10px] uppercase font-bold bg-red-500 text-white px-2 py-1">
                          ERR: NO_BODY
                        </div>
                      )}
                    </a>
                  ))}
                  {data.jobs.length === 0 && <p className="font-bold uppercase col-span-full py-10 text-center text-xl">NO_RECORDS_MATCH_QUERY</p>}
                </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
