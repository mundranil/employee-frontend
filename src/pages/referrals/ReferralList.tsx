// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Plus, Search, Filter, Eye, Edit, Trash2, User, Briefcase, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';

// const API_BASE_URL = 'http://localhost:8000/api';

// const ReferralList = () => {
//   const navigate = useNavigate();
//   const { user } = useAuthStore();

//   const [referrals, setReferrals] = useState<any[]>([]);
//   const [filteredReferrals, setFilteredReferrals] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');

//   useEffect(() => {
//     fetchReferrals();
//   }, []);

//   useEffect(() => {
//     filterReferrals();
//   }, [searchTerm, statusFilter, referrals]);

//   const fetchReferrals = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/referrals`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (response.ok) {
//         const data = await response.json();
//         setReferrals(data);
//         setFilteredReferrals(data);
//       }
//     } catch (err) {
//       console.error('Error fetching referrals:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filterReferrals = () => {
//     let filtered = [...referrals];

//     if (searchTerm) {
//       filtered = filtered.filter(ref =>
//         ref.candidate_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         ref.candidate_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         ref.job_title?.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }

//     if (statusFilter !== 'all') {
//       filtered = filtered.filter(ref => ref.status === statusFilter);
//     }

//     setFilteredReferrals(filtered);
//   };

//   const getStatusBadge = (status: string) => {
//     const statusConfig: any = {
//       submitted: { bg: 'bg-blue-100', text: 'text-blue-700', icon: Clock },
//       under_review: { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: AlertCircle },
//       shortlisted: { bg: 'bg-purple-100', text: 'text-purple-700', icon: CheckCircle },
//       selected: { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle },
//       rejected: { bg: 'bg-red-100', text: 'text-red-700', icon: XCircle },
//     };

//     const config = statusConfig[status] || statusConfig.submitted;
//     const Icon = config.icon;

//     return (
//       <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium ${config.bg} ${config.text}`}>
//         <Icon className="h-3.5 w-3.5" />
//         {status?.replace('_', ' ').toUpperCase() || 'SUBMITTED'}
//       </span>
//     );
//   };

//   const handleDelete = async (id: number) => {
//     if (!window.confirm('Are you sure you want to delete this referral?')) return;

//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/referrals/${id}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (response.ok) {
//         fetchReferrals();
//       }
//     } catch (err) {
//       console.error('Error deleting referral:', err);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="space-y-5">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Referrals</h1>
//             <p className="text-sm text-gray-600 mt-1">Manage and track candidate referrals</p>
//           </div>
//         </div>
//         <div className="flex items-center justify-center py-12">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: 'rgb(0, 163, 97)' }}></div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-5">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Referrals</h1>
//           <p className="text-sm text-gray-600 mt-1">Manage and track candidate referrals</p>
//         </div>
//         <button
//           onClick={() => navigate('/referrals/create')}
//           className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-colors"
//           style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//           onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)')}
//           onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)')}
//         >
//           <Plus className="h-4 w-4" />
//           New Referral
//         </button>
//       </div>

//       {/* Stats Bar */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <div className="bg-white border border-gray-200 p-4">
//           <div className="text-2xl font-bold text-gray-900">{referrals.length}</div>
//           <div className="text-sm text-gray-600 mt-1">Total Referrals</div>
//         </div>
//         <div className="bg-white border border-gray-200 p-4">
//           <div className="text-2xl font-bold text-yellow-600">
//             {referrals.filter(r => r.status === 'under_review').length}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">Under Review</div>
//         </div>
//         <div className="bg-white border border-gray-200 p-4">
//           <div className="text-2xl font-bold text-purple-600">
//             {referrals.filter(r => r.status === 'shortlisted').length}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">Shortlisted</div>
//         </div>
//         <div className="bg-white border border-gray-200 p-4">
//           <div className="text-2xl font-bold" style={{ color: 'rgb(0, 163, 97)' }}>
//             {referrals.filter(r => r.status === 'selected').length}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">Selected</div>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="bg-white border border-gray-200 p-4">
//         <div className="flex flex-col md:flex-row gap-4">
//           {/* Search */}
//           <div className="flex-1">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search by candidate name, email, or job title..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>
//           </div>

//           {/* Status Filter */}
//           <div className="w-full md:w-48">
//             <div className="relative">
//               <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none bg-white"
//               >
//                 <option value="all">All Status</option>
//                 <option value="submitted">Submitted</option>
//                 <option value="under_review">Under Review</option>
//                 <option value="shortlisted">Shortlisted</option>
//                 <option value="selected">Selected</option>
//                 <option value="rejected">Rejected</option>
//               </select>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Referrals List */}
//       {filteredReferrals.length === 0 ? (
//         <div className="bg-white border border-gray-200 p-12 text-center">
//           <User className="h-12 w-12 mx-auto text-gray-300 mb-4" />
//           <h3 className="text-base font-semibold text-gray-900 mb-2">No referrals found</h3>
//           <p className="text-sm text-gray-600 mb-6">
//             {searchTerm || statusFilter !== 'all'
//               ? 'Try adjusting your filters'
//               : 'Get started by creating your first referral'}
//           </p>
//           {!searchTerm && statusFilter === 'all' && (
//             <button
//               onClick={() => navigate('/referrals/create')}
//               className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white"
//               style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//             >
//               <Plus className="h-4 w-4" />
//               New Referral
//             </button>
//           )}
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {filteredReferrals.map((referral) => (
//             <div
//               key={referral.id}
//               className="bg-white border border-gray-200 p-5 hover:border-gray-300 transition-colors"
//             >
//               <div className="flex items-start justify-between">
//                 <div className="flex-1">
//                   <div className="flex items-center gap-4 mb-3">
//                     <h3 className="text-base font-semibold text-gray-900">
//                       {referral.candidate_name}
//                     </h3>
//                     {getStatusBadge(referral.status)}
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
//                     <div className="flex items-center gap-2 text-gray-600">
//                       <Briefcase className="h-4 w-4 flex-shrink-0" />
//                       <span className="truncate">{referral.job_title || 'No job assigned'}</span>
//                     </div>
//                     <div className="flex items-center gap-2 text-gray-600">
//                       <User className="h-4 w-4 flex-shrink-0" />
//                       <span className="truncate">{referral.candidate_email}</span>
//                     </div>
//                     <div className="flex items-center gap-2 text-gray-600">
//                       <Clock className="h-4 w-4 flex-shrink-0" />
//                       <span>{referral.created_at ? new Date(referral.created_at).toLocaleDateString() : 'N/A'}</span>
//                     </div>
//                   </div>

//                   {referral.about_candidate && (
//                     <p className="mt-3 text-sm text-gray-600 line-clamp-2">
//                       {referral.about_candidate}
//                     </p>
//                   )}
//                 </div>

//                 <div className="flex items-center gap-2 ml-4">
//                   <button
//                     onClick={() => navigate(`/referrals/${referral.id}`)}
//                     className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors"
//                     title="View Details"
//                   >
//                     <Eye className="h-4 w-4" />
//                   </button>
//                   <button
//                     onClick={() => navigate(`/referrals/${referral.id}/edit`)}
//                     className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
//                     title="Edit"
//                   >
//                     <Edit className="h-4 w-4" />
//                   </button>
//                   {(user?.role === 'admin' || user?.role === 'hr') && (
//                     <button
//                       onClick={() => handleDelete(referral.id)}
//                       className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
//                       title="Delete"
//                     >
//                       <Trash2 className="h-4 w-4" />
//                     </button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ReferralList;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Search, Filter, Eye, Edit, Trash2, Briefcase, Clock, 
  Mail, Calendar, FileText, Loader2
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const API_BASE_URL = 'http://localhost:8000/api';

const ReferralList = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [referrals, setReferrals] = useState<any[]>([]);
  const [filteredReferrals, setFilteredReferrals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => { fetchReferrals(); }, []);
  useEffect(() => { filterReferrals(); }, [searchTerm, statusFilter, referrals]);

  const fetchReferrals = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/referrals`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setReferrals(data);
        setFilteredReferrals(data);
      }
    } catch (err) {
      console.error('Error fetching referrals:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterReferrals = () => {
    let filtered = [...referrals];
    if (searchTerm) {
      filtered = filtered.filter(ref =>
        ref.candidate_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ref.candidate_email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ref.department?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (statusFilter !== 'all') {
      filtered = filtered.filter(ref => ref.status === statusFilter);
    }
    setFilteredReferrals(filtered);
  };

  const getStatusStyle = (status: string) => {
    const styles: Record<string, { bg: string; text: string }> = {
      pending: { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]' },
      submitted: { bg: 'bg-[#e7f3ff]', text: 'text-[#0073bb]' },
      under_review: { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]' },
      shortlisted: { bg: 'bg-[#f3e8ff]', text: 'text-[#7c3aed]' },
      selected: { bg: 'bg-[#d5f5e3]', text: 'text-[rgb(0,128,77)]' },
      rejected: { bg: 'bg-[#fef2f2]', text: 'text-[#c0392b]' },
    };
    return styles[status] || styles.pending;
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      pending: 'Pending', submitted: 'Submitted', under_review: 'Under Review',
      shortlisted: 'Shortlisted', selected: 'Selected', rejected: 'Rejected',
    };
    return labels[status] || 'Pending';
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this referral?')) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/referrals/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) fetchReferrals();
    } catch (err) {
      console.error('Error deleting referral:', err);
    }
  };

  const stats = {
    total: referrals.length,
    pending: referrals.filter(r => r.status === 'pending' || r.status === 'submitted').length,
    shortlisted: referrals.filter(r => r.status === 'shortlisted').length,
    selected: referrals.filter(r => r.status === 'selected').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 text-[rgb(0,128,77)] animate-spin" />
          <p className="text-sm text-[#545b64]">Loading referrals...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-8">
      {/* Header with Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="flex items-center gap-6">
          <h1 className="text-lg font-bold text-[#16191f]">My Referrals</h1>
          <div className="hidden sm:flex items-center gap-4 text-sm border-l border-[#d5d5d5] pl-6">
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">Total:</span>
              <span className="font-bold text-[#16191f]">{stats.total}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">Pending:</span>
              <span className="font-bold text-[#16191f]">{stats.pending}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">Shortlisted:</span>
              <span className="font-bold text-[#16191f]">{stats.shortlisted}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">Selected:</span>
              <span className="font-bold text-[rgb(0,128,77)]">{stats.selected}</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => navigate('/referrals/create')}
          className="inline-flex items-center gap-2 px-4 py-2 border border-[rgb(0,128,77)] text-[rgb(0,128,77)] hover:bg-[rgb(0,128,77)] hover:text-white bg-white text-sm font-medium rounded-[5px] transition-colors cursor-pointer shrink-0"
        >
          <Plus className="h-4 w-4" />
          Create Referral
        </button>
      </div>

      {/* Mobile Stats */}
      <div className="sm:hidden grid grid-cols-4 gap-3 mb-4 text-center">
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[#16191f]">{stats.total}</p>
          <p className="text-xs text-[#545b64]">Total</p>
        </div>
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[#16191f]">{stats.pending}</p>
          <p className="text-xs text-[#545b64]">Pending</p>
        </div>
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[#16191f]">{stats.shortlisted}</p>
          <p className="text-xs text-[#545b64]">Shortlisted</p>
        </div>
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[rgb(0,128,77)]">{stats.selected}</p>
          <p className="text-xs text-[#545b64]">Selected</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#d5d5d5] rounded-[5px] mb-5">
        <div className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#687078]" />
                <input
                  type="text"
                  placeholder="Search by name, email, or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 h-8 text-sm border border-[#aab7b8] rounded-[5px] focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">Status</label>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#687078]" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full pl-10 pr-4 h-8 text-sm border border-[#aab7b8] rounded-[5px] bg-white focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="submitted">Submitted</option>
                  <option value="under_review">Under Review</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="selected">Selected</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Referrals List */}
      <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
        <div className="border-b border-[#d5d5d5] px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-bold text-[#16191f]">Referrals ({filteredReferrals.length})</span>
          <span className="text-xs text-[#545b64]">Showing {filteredReferrals.length} of {referrals.length}</span>
        </div>

        {filteredReferrals.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-4 bg-[#f5f5f5] rounded-full flex items-center justify-center">
              <FileText className="h-7 w-7 text-[#aab7b8]" />
            </div>
            <h3 className="text-sm font-bold text-[#16191f] mb-1">No referrals found</h3>
            <p className="text-sm text-[#545b64] mb-5">
              {searchTerm || statusFilter !== 'all' ? 'Try adjusting your search or filter' : 'Create your first referral to get started'}
            </p>
            {!searchTerm && statusFilter === 'all' && (
              <button onClick={() => navigate('/referrals/create')} className="inline-flex items-center gap-2 px-4 py-2 border border-[rgb(0,128,77)] text-[rgb(0,128,77)] hover:bg-[rgb(0,128,77)] hover:text-white bg-white text-sm font-medium rounded-[5px] transition-colors cursor-pointer">
                <Plus className="h-4 w-4" />
                Create Referral
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[#e8e8e8]">
            {filteredReferrals.map((referral) => {
              const statusStyle = getStatusStyle(referral.status);
              
              return (
                <div key={referral.id} className="p-4 hover:bg-[#fafafa] transition-colors cursor-pointer" onClick={() => navigate(`/referrals/${referral.id}`)}>
                  <div className="flex items-start gap-4">
                    {/* Green Circle Avatar */}
                    {/* <div className="hidden sm:flex w-10 h-10 bg-[rgb(0,128,77)] rounded-full items-center justify-center text-white font-bold text-sm shrink-0">
                      {referral.candidate_name?.charAt(0)?.toUpperCase() || 'C'}
                    </div> */}

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-2">
                        <span className="text-sm font-bold text-[#16191f]">{referral.candidate_name}</span>
                        <span className={`text-[9px] font-medium px-1 py-px rounded w-fit leading-tight ${statusStyle.bg} ${statusStyle.text}`}>
                          {getStatusLabel(referral.status)}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-1 gap-x-4 text-xs text-[#545b64]">
                        <div className="flex items-center gap-1.5">
                          <Briefcase className="h-3.5 w-3.5 text-[#888] shrink-0" />
                          <span className="truncate">{referral.department || '-'}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5 text-[#0073bb] shrink-0" />
                          <span className="truncate text-[#0073bb]">{referral.candidate_email}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#888] shrink-0" />
                          <span>{referral.experience || '-'}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#888] shrink-0" />
                          <span>{referral.created_at ? new Date(referral.created_at).toLocaleDateString() : '-'}</span>
                        </div>
                      </div>

                      {referral.skills && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {referral.skills.split(',').slice(0, 4).map((skill: string, idx: number) => (
                            <span key={idx} className="px-1 py-px bg-[#f5f5f5] text-[#545b64] text-[9px] rounded leading-tight">{skill.trim()}</span>
                          ))}
                          {referral.skills.split(',').length > 4 && (
                            <span className="px-1 py-px bg-[#f5f5f5] text-[#545b64] text-[9px] rounded leading-tight">+{referral.skills.split(',').length - 4}</span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button onClick={() => navigate(`/referrals/${referral.id}`)} className="p-2 text-[#545b64] hover:text-[#16191f] hover:bg-[#f0f0f0] rounded-[5px] transition-colors cursor-pointer" title="View">
                        <Eye className="h-4 w-4" />
                      </button>
                      <button onClick={() => navigate(`/referrals/${referral.id}/edit`)} className="p-2 text-[#545b64] hover:text-[#16191f] hover:bg-[#f0f0f0] rounded-[5px] transition-colors cursor-pointer" title="Edit">
                        <Edit className="h-4 w-4" />
                      </button>
                      {(user?.role === 'admin' || user?.role === 'hr') && (
                        <button onClick={() => handleDelete(referral.id)} className="p-2 text-[#545b64] hover:text-[#c0392b] hover:bg-[#fef2f2] rounded-[5px] transition-colors cursor-pointer" title="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReferralList;