import { useState } from 'react';
import { Briefcase, MapPin, Calendar, Award, CheckCircle, Search, ExternalLink } from 'lucide-react';
import { MOCK_OPPORTUNITIES } from '../../data/mockData';
import { useApp } from '../../context/AppContext';
import { Modal, Toast } from '../../components/UI';

const TYPES = ['All', 'Exhibition', 'Training', 'Government Scheme', 'Export Opportunity'];

export default function CareerOpportunities() {
  const { appliedOpportunities, applyForOpportunity } = useApp();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState(null);

  const filtered = MOCK_OPPORTUNITIES.filter(o => {
    const ms =
      o.title.toLowerCase().includes(search.toLowerCase()) ||
      o.description.toLowerCase().includes(search.toLowerCase()) ||
      o.location.toLowerCase().includes(search.toLowerCase());
    const mt = typeFilter === 'All' || o.type === typeFilter;
    return ms && mt;
  });

  const handleApply = (opp) => {
    applyForOpportunity(opp.id, opp.title);
    setToast({ msg: `Successfully applied for ${opp.title}!`, type: 'success' });
    setSelected(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Briefcase size={22} className="text-orange-600" /> Career & Scheme Opportunity Matching
          </h2>
          <p className="text-sm text-gray-500">AI-matched exhibitions, training programs, and government schemes based on your craft profile.</p>
        </div>
        <span className="badge bg-green-100 text-green-700 px-3 py-1">
          {appliedOpportunities.length} Applied
        </span>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input-field pl-9"
            placeholder="Search opportunities..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {TYPES.map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                typeFilter === t ? 'bg-purple-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-purple-300'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Opportunities Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {filtered.map(opp => {
          const isApplied = appliedOpportunities.includes(opp.id);
          return (
            <div key={opp.id} className="card hover:shadow-md transition-shadow flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <span className="badge bg-purple-100 text-purple-700">{opp.type}</span>
                  <span className={`badge ${opp.match >= 90 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {opp.match}% Match
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-800">{opp.title}</h3>
                <p className="text-xs text-gray-500 font-medium mb-2">{opp.org}</p>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed">{opp.description}</p>

                {/* Match Progress Bar */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Profile Compatibility</span>
                    <span className="font-semibold text-gray-700">{opp.match}%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-2 rounded-full ${opp.match >= 90 ? 'bg-green-500' : 'bg-blue-500'}`}
                      style={{ width: `${opp.match}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-gray-600 bg-gray-50 p-3 rounded-xl">
                  <p className="flex items-center gap-2"><MapPin size={14} className="text-purple-600" /> Location: <span className="font-medium">{opp.location}</span></p>
                  <p className="flex items-center gap-2"><Calendar size={14} className="text-blue-600" /> Schedule: <span className="font-medium">{opp.date}</span></p>
                  <p className="flex items-center gap-2"><Award size={14} className="text-orange-600" /> Eligibility: <span className="font-medium">{opp.eligibility}</span></p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-gray-100 gap-3">
                <span className="text-xs font-semibold text-green-700">{opp.stipend}</span>
                <div className="flex gap-2">
                  <button onClick={() => setSelected(opp)} className="btn-secondary text-xs py-2 px-3 flex items-center gap-1">
                    <ExternalLink size={14} /> View
                  </button>
                  {isApplied ? (
                    <span className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-green-100 text-green-700 text-xs font-semibold">
                      <CheckCircle size={14} /> Applied
                    </span>
                  ) : (
                    <button onClick={() => handleApply(opp)} className="btn-primary text-xs py-2 px-4">
                      Apply Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.title || 'Opportunity Details'}>
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="badge bg-purple-100 text-purple-700">{selected.type}</span>
              <span className="badge bg-green-100 text-green-700">{selected.match}% Profile Match</span>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">{selected.description}</p>
            <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
              <p><span className="text-gray-500">Organizer:</span> <strong>{selected.org}</strong></p>
              <p><span className="text-gray-500">Location:</span> <strong>{selected.location}</strong></p>
              <p><span className="text-gray-500">Schedule:</span> <strong>{selected.date}</strong></p>
              <p><span className="text-gray-500">Eligibility:</span> <strong>{selected.eligibility}</strong></p>
              <p><span className="text-gray-500">Benefit / Grant:</span> <strong className="text-green-700">{selected.stipend}</strong></p>
            </div>
            <div className="flex gap-3 pt-2">
              <button onClick={() => setSelected(null)} className="btn-secondary flex-1">Close</button>
              {appliedOpportunities.includes(selected.id) ? (
                <button disabled className="btn-success flex-1 opacity-75">Already Applied</button>
              ) : (
                <button onClick={() => handleApply(selected)} className="btn-primary flex-1">Submit Application</button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
