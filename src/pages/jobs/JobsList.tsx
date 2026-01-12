// import { memo, useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Briefcase, Plus, Search, Users, AlertCircle, Loader } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';

// const API_BASE_URL = 'http://localhost:8000/api';

// interface Job {
//   id: number;
//   title: string;
//   department: string;
//   location: string;
//   experience_required: string;
//   status: string;
//   description: string;
//   requirements: string;
//   created_at: string;
//   referral_count?: number;
// }

// const JobsList = memo(() => {
//   const navigate = useNavigate();
//   const { user } = useAuthStore();
//   const [jobs, setJobs] = useState<Job[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');
//   const [departmentFilter, setDepartmentFilter] = useState('all');

//   // Fetch jobs from backend
//   useEffect(() => {
//     fetchJobs();
//   }, []);

//   const fetchJobs = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/jobs`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch jobs');
//       }

//       const data = await response.json();
//       setJobs(data);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'An error occurred');
//       console.error('Error fetching jobs:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Get unique departments from jobs
//   const departments = ['all', ...Array.from(new Set(jobs.map(job => job?.department).filter(Boolean)))];

//   // Filter jobs
//   const filteredJobs = jobs.filter(job => {
//     const matchesSearch = (job?.title?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
//                           (job?.department?.toLowerCase() || '').includes(searchTerm.toLowerCase());
//     const matchesStatus = statusFilter === 'all' || job?.status === statusFilter;
//     const matchesDepartment = departmentFilter === 'all' || job?.department === departmentFilter;
//     return matchesSearch && matchesStatus && matchesDepartment;
//   });

//   const getStatusBadge = (status: string) => {
//     const statusConfig = {
//       open: { label: 'Open', class: 'bg-green-100 text-green-800' },
//       closed: { label: 'Closed', class: 'bg-gray-100 text-gray-800' },
//       on_hold: { label: 'On Hold', class: 'bg-amber-100 text-amber-800' },
//     };
//     const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.open;
//     return <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${config.class}`}>{config.label}</span>;
//   };

//   // Calculate stats
//   const stats = {
//     total: jobs.length,
//     open: jobs.filter(j => j?.status === 'open').length,
//     totalReferrals: jobs.reduce((sum, j) => sum + (j?.referral_count || 0), 0),
//   };

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-96">
//         <div className="text-center">
//           <Loader className="h-8 w-8 animate-spin text-gray-400 mx-auto mb-4" />
//           <p className="text-sm text-gray-600">Loading jobs...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="bg-red-50 border border-red-200 p-5">
//         <div className="flex items-center gap-3">
//           <AlertCircle className="h-5 w-5 text-red-600" />
//           <div>
//             <h3 className="text-sm font-semibold text-red-900">Error Loading Jobs</h3>
//             <p className="text-sm text-red-700 mt-1">{error}</p>
//           </div>
//         </div>
//         <button
//           onClick={fetchJobs}
//           className="mt-3 px-4 py-2 text-sm text-white"
//           style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-5">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Job Openings</h1>
//           <p className="text-sm text-gray-600 mt-1">Manage job postings and track referrals</p>
//         </div>
//         <button
//           onClick={() => navigate('/jobs/create')}
//           className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors"
//           style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//           onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)'}
//           onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)'}
//         >
//           <Plus className="h-4 w-4" />
//           Post New Job
//         </button>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
//         <div className="bg-white border border-gray-200 p-5 hover:shadow-md transition-all">
//           <div className="flex items-center gap-3">
//             <div className="h-12 w-12 bg-blue-50 flex items-center justify-center">
//               <Briefcase className="h-6 w-6 text-blue-600" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-600">Total Jobs</p>
//               <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white border border-gray-200 p-5 hover:shadow-md transition-all">
//           <div className="flex items-center gap-3">
//             <div className="h-12 w-12 bg-green-50 flex items-center justify-center">
//               <Briefcase className="h-6 w-6 text-green-600" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-600">Open Positions</p>
//               <p className="text-2xl font-bold text-gray-900">{stats.open}</p>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white border border-gray-200 p-5 hover:shadow-md transition-all">
//           <div className="flex items-center gap-3">
//             <div className="h-12 w-12 bg-purple-50 flex items-center justify-center">
//               <Users className="h-6 w-6 text-purple-600" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-600">Total Referrals</p>
//               <p className="text-2xl font-bold text-gray-900">{stats.totalReferrals}</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="bg-white border border-gray-200 p-5">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {/* Search */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search by title or department..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>
//           </div>

//           {/* Status Filter */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
//             <select
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e.target.value)}
//               className="w-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
//             >
//               <option value="all">All Status</option>
//               <option value="open">Open</option>
//               <option value="closed">Closed</option>
//               <option value="on_hold">On Hold</option>
//             </select>
//           </div>

//           {/* Department Filter */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
//             <select
//               value={departmentFilter}
//               onChange={(e) => setDepartmentFilter(e.target.value)}
//               className="w-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
//             >
//               {departments.map((dept) => (
//                 <option key={dept} value={dept}>
//                   {dept === 'all' ? 'All Departments' : dept}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Jobs Table */}
//       <div className="bg-white border border-gray-200">
//         <div className="p-5 border-b border-gray-200">
//           <h2 className="text-base font-semibold text-gray-900">
//             {filteredJobs.length} {filteredJobs.length === 1 ? 'Position' : 'Positions'} Found
//           </h2>
//         </div>

//         {filteredJobs.length === 0 ? (
//           <div className="p-12 text-center">
//             <Briefcase className="h-12 w-12 text-gray-300 mx-auto mb-4" />
//             <h3 className="text-sm font-medium text-gray-900 mb-2">No jobs found</h3>
//             <p className="text-sm text-gray-600">
//               {searchTerm || statusFilter !== 'all' || departmentFilter !== 'all'
//                 ? 'Try adjusting your filters'
//                 : 'Post your first job to get started'}
//             </p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50 border-b border-gray-200">
//                 <tr>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Position</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Department</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Location</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Experience</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Referrals</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Posted</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Action</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {filteredJobs.map((job) => (
//                   <tr key={job.id} className="hover:bg-gray-50 transition-colors">
//                     <td className="px-5 py-4">
//                       <div className="flex items-center gap-2">
//                         <Briefcase className="h-4 w-4 text-gray-400" />
//                         <span className="text-sm text-gray-900">{job.title || 'Untitled'}</span>
//                       </div>
//                     </td>
//                     <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.department || 'N/A'}</span></td>
//                     <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.location || 'N/A'}</span></td>
//                     <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.experience_required || 'N/A'}</span></td>
//                     <td className="px-5 py-4">
//                       <div className="flex items-center gap-1">
//                         <Users className="h-3 w-3 text-gray-400" />
//                         <span className="text-sm font-medium text-gray-900">{job.referral_count || 0}</span>
//                       </div>
//                     </td>
//                     <td className="px-5 py-4">
//                       <span className="text-sm text-gray-600">
//                         {job.created_at ? new Date(job.created_at).toLocaleDateString() : 'N/A'}
//                       </span>
//                     </td>
//                     <td className="px-5 py-4">{getStatusBadge(job.status || 'open')}</td>
//                     <td className="px-5 py-4">
//                       <button
//                         onClick={() => navigate(`/jobs/${job.id}`)}
//                         className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
//                       >
//                         view details
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// });

// JobsList.displayName = 'JobsList';

// export default JobsList;

import { memo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Plus, Search, Users, AlertCircle, Loader2, MapPin, Clock, Eye, Filter } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const API_BASE_URL = 'http://localhost:8000/api';

interface Job {
  id: number;
  title: string;
  department: string;
  location: string;
  experience_required: string;
  status: string;
  description: string;
  requirements: string;
  created_at: string;
  referral_count?: number;
}

const JobsList = memo(() => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/jobs`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Failed to fetch jobs');
      const data = await response.json();
      setJobs(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const departments = ['all', ...Array.from(new Set(jobs.map(job => job?.department).filter(Boolean)))];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = (job?.title?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                          (job?.department?.toLowerCase() || '').includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job?.status === statusFilter;
    const matchesDepartment = departmentFilter === 'all' || job?.department === departmentFilter;
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  const getStatusStyle = (status: string) => {
    const styles: Record<string, { bg: string; text: string; label: string }> = {
      open: { bg: 'bg-[#d5f5e3]', text: 'text-[rgb(0,128,77)]', label: 'Open' },
      closed: { bg: 'bg-[#f5f5f5]', text: 'text-[#545b64]', label: 'Closed' },
      on_hold: { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]', label: 'On Hold' },
    };
    return styles[status] || styles.open;
  };

  const stats = {
    total: jobs.length,
    open: jobs.filter(j => j?.status === 'open').length,
    totalReferrals: jobs.reduce((sum, j) => sum + (j?.referral_count || 0), 0),
  };

  if (loading) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-6 mb-6">
          <h1 className="text-lg font-bold text-[#16191f]">Job Openings</h1>
        </div>
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="h-8 w-8 text-[rgb(0,128,77)] animate-spin" />
            <p className="text-sm text-[#545b64]">Loading jobs...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-6 mb-6">
          <h1 className="text-lg font-bold text-[#16191f]">Job Openings</h1>
        </div>
        <div className="bg-[#fef2f2] border border-[#f5c6cb] rounded-[5px] p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-[#c0392b]" />
            <p className="text-sm text-[#c0392b]">{error}</p>
          </div>
        </div>
        <button
          onClick={fetchJobs}
          className="mt-4 px-4 py-2 bg-[rgb(0,128,77)] hover:bg-[rgb(0,110,65)] text-white text-sm font-medium rounded-[5px] cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="pb-8">
      {/* Header with Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="flex items-center gap-6">
          <h1 className="text-lg font-bold text-[#16191f]">Job Openings</h1>
          <div className="hidden sm:flex items-center gap-4 text-sm border-l border-[#d5d5d5] pl-6">
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">Total:</span>
              <span className="font-bold text-[#16191f]">{stats.total}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">Open:</span>
              <span className="font-bold text-[rgb(0,128,77)]">{stats.open}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">Referrals:</span>
              <span className="font-bold text-[#16191f]">{stats.totalReferrals}</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => navigate('/jobs/create')}
          className="inline-flex items-center gap-2 px-4 py-2 border border-[rgb(0,128,77)] text-[rgb(0,128,77)] hover:bg-[rgb(0,128,77)] hover:text-white bg-white text-sm font-medium rounded-[5px] transition-colors cursor-pointer shrink-0"
        >
          <Plus className="h-4 w-4" />
          Post New Job
        </button>
      </div>

      {/* Mobile Stats */}
      <div className="sm:hidden grid grid-cols-3 gap-3 mb-4 text-center">
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[#16191f]">{stats.total}</p>
          <p className="text-xs text-[#545b64]">Total</p>
        </div>
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[rgb(0,128,77)]">{stats.open}</p>
          <p className="text-xs text-[#545b64]">Open</p>
        </div>
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[#16191f]">{stats.totalReferrals}</p>
          <p className="text-xs text-[#545b64]">Referrals</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#d5d5d5] rounded-[5px] mb-5">
        <div className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#687078]" />
                <input
                  type="text"
                  placeholder="Search by title or department..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 h-8 text-sm border border-[#aab7b8] rounded-[5px] focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">Status</label>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#687078]" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full pl-10 pr-4 h-8 text-sm border border-[#aab7b8] rounded-[5px] bg-white focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="open">Open</option>
                  <option value="closed">Closed</option>
                  <option value="on_hold">On Hold</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">Department</label>
              <div className="relative">
                <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#687078]" />
                <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="w-full pl-10 pr-4 h-8 text-sm border border-[#aab7b8] rounded-[5px] bg-white focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none appearance-none cursor-pointer"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept === 'all' ? 'All Departments' : dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Jobs Table */}
      <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
        <div className="border-b border-[#d5d5d5] px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-bold text-[#16191f]">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'Position' : 'Positions'}
          </span>
          <span className="text-xs text-[#545b64]">Showing {filteredJobs.length} of {jobs.length}</span>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-4 bg-[#f5f5f5] rounded-full flex items-center justify-center">
              <Briefcase className="h-7 w-7 text-[#aab7b8]" />
            </div>
            <h3 className="text-sm font-bold text-[#16191f] mb-1">No jobs found</h3>
            <p className="text-sm text-[#545b64] mb-5">
              {searchTerm || statusFilter !== 'all' || departmentFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'Post your first job to get started'}
            </p>
            {!searchTerm && statusFilter === 'all' && departmentFilter === 'all' && (
              <button
                onClick={() => navigate('/jobs/create')}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[rgb(0,128,77)] text-[rgb(0,128,77)] hover:bg-[rgb(0,128,77)] hover:text-white bg-white text-sm font-medium rounded-[5px] transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Post New Job
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#fafafa] border-b border-[#e8e8e8]">
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Position</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Department</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Location</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Experience</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Referrals</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Posted</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Status</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e8e8]">
                {filteredJobs.map((job) => {
                  const statusStyle = getStatusStyle(job.status || 'open');
                  return (
                    <tr key={job.id} className="hover:bg-[#fafafa] transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4 text-[#888]" />
                          <span className="text-sm font-medium text-[#16191f]">{job.title || 'Untitled'}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-[#545b64]">{job.department || '-'}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#888]" />
                          <span className="text-sm text-[#545b64]">{job.location || '-'}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#888]" />
                          <span className="text-sm text-[#545b64]">{job.experience_required || '-'}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-[#888]" />
                          <span className="text-sm font-bold text-[#16191f]">{job.referral_count || 0}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-[#545b64]">
                          {job.created_at ? new Date(job.created_at).toLocaleDateString() : '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${statusStyle.bg} ${statusStyle.text}`}>
                          {statusStyle.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => navigate(`/jobs/${job.id}`)}
                          className="p-1.5 text-[#545b64] hover:text-[#0073bb] hover:bg-[#f2f8fd] rounded-[5px] transition-colors cursor-pointer"
                          title="View"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
});

export default JobsList;