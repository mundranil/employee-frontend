// import { memo, useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { 
//   ArrowLeft, Edit2, Trash2, Users, MapPin, Briefcase, 
//   Calendar, Clock, Loader, AlertCircle, CheckCircle 
// } from 'lucide-react';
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
//   updated_at: string;
// }

// interface Referral {
//   id: number;
//   candidate_name: string;
//   candidate_email: string;
//   candidate_phone: string;
//   status: string;
//   submitted_at: string;
//   referred_by_name: string;
// }

// const JobDetail = memo(() => {
//   const navigate = useNavigate();
//   const { id } = useParams<{ id: string }>();
//   const { user } = useAuthStore();
  
//   const [job, setJob] = useState<Job | null>(null);
//   const [referrals, setReferrals] = useState<Referral[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [deleteLoading, setDeleteLoading] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);

//   useEffect(() => {
//     if (id) {
//       fetchJobDetails();
//       fetchJobReferrals();
//     }
//   }, [id]);

//   const fetchJobDetails = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch job details');
//       }

//       const data = await response.json();
//       setJob(data);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'An error occurred');
//       console.error('Error fetching job:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchJobReferrals = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/jobs/${id}/referrals`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (response.ok) {
//         const data = await response.json();
//         setReferrals(data);
//       }
//     } catch (err) {
//       console.error('Error fetching referrals:', err);
//     }
//   };

//   const handleDelete = async () => {
//     try {
//       setDeleteLoading(true);
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (!response.ok) {
//         throw new Error('Failed to delete job');
//       }

//       navigate('/jobs');
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'An error occurred');
//       console.error('Error deleting job:', err);
//     } finally {
//       setDeleteLoading(false);
//       setShowDeleteModal(false);
//     }
//   };

//   const getStatusBadge = (status: string) => {
//     const statusConfig = {
//       open: { label: 'Open', class: 'bg-green-100 text-green-800', icon: CheckCircle },
//       closed: { label: 'Closed', class: 'bg-gray-100 text-gray-800', icon: Clock },
//       on_hold: { label: 'On Hold', class: 'bg-amber-100 text-amber-800', icon: Clock },
//       submitted: { label: 'Submitted', class: 'bg-blue-100 text-blue-800', icon: CheckCircle },
//       under_review: { label: 'Under Review', class: 'bg-amber-100 text-amber-800', icon: Clock },
//       shortlisted: { label: 'Shortlisted', class: 'bg-purple-100 text-purple-800', icon: CheckCircle },
//       selected: { label: 'Selected', class: 'bg-green-100 text-green-800', icon: CheckCircle },
//       rejected: { label: 'Rejected', class: 'bg-red-100 text-red-800', icon: Clock },
//     };
//     const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.open;
//     const Icon = config.icon;
//     return (
//       <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-full ${config.class}`}>
//         <Icon className="h-3 w-3" />
//         {config.label}
//       </span>
//     );
//   };

//   const canEdit = user?.role === 'admin' || user?.role === 'hr' || user?.role === 'hiring_manager';

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center h-96">
//         <div className="text-center">
//           <Loader className="h-8 w-8 animate-spin text-gray-400 mx-auto mb-4" />
//           <p className="text-sm text-gray-600">Loading job details...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error || !job) {
//     return (
//       <div className="bg-red-50 border border-red-200 p-5">
//         <div className="flex items-center gap-3">
//           <AlertCircle className="h-5 w-5 text-red-600" />
//           <div>
//             <h3 className="text-sm font-semibold text-red-900">Error Loading Job</h3>
//             <p className="text-sm text-red-700 mt-1">{error || 'Job not found'}</p>
//           </div>
//         </div>
//         <button
//           onClick={() => navigate('/jobs')}
//           className="mt-3 px-4 py-2 text-sm text-white"
//           style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//         >
//           Back to Jobs
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-5">
//       {/* Header */}
//       <div className="flex items-start justify-between">
//         <div className="flex items-start gap-4">
//           <button
//             onClick={() => navigate('/jobs')}
//             className="p-2 hover:bg-gray-100 transition-colors mt-1"
//           >
//             <ArrowLeft className="h-5 w-5 text-gray-600" />
//           </button>
//           <div>
//             <div className="flex items-center gap-3 mb-2">
//               <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
//               {getStatusBadge(job.status)}
//             </div>
//             <div className="flex items-center gap-4 text-sm text-gray-600">
//               <div className="flex items-center gap-1">
//                 <Briefcase className="h-4 w-4" />
//                 {job.department}
//               </div>
//               <div className="flex items-center gap-1">
//                 <MapPin className="h-4 w-4" />
//                 {job.location}
//               </div>
//               <div className="flex items-center gap-1">
//                 <Clock className="h-4 w-4" />
//                 {job.experience_required}
//               </div>
//               <div className="flex items-center gap-1">
//                 <Calendar className="h-4 w-4" />
//                 Posted {new Date(job.created_at).toLocaleDateString()}
//               </div>
//             </div>
//           </div>
//         </div>

//         {canEdit && (
//           <div className="flex items-center gap-2">
//             <button
//               onClick={() => navigate(`/jobs/${id}/edit`)}
//               className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
//             >
//               <Edit2 className="h-4 w-4" />
//               Edit
//             </button>
//             <button
//               onClick={() => setShowDeleteModal(true)}
//               className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-red-600 hover:bg-red-700 transition-colors"
//             >
//               <Trash2 className="h-4 w-4" />
//               Delete
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
//         <div className="bg-white border border-gray-200 p-5">
//           <div className="flex items-center gap-3">
//             <div className="h-10 w-10 bg-blue-50 flex items-center justify-center">
//               <Users className="h-5 w-5 text-blue-600" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-600">Total Referrals</p>
//               <p className="text-xl font-bold text-gray-900">{referrals.length}</p>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white border border-gray-200 p-5">
//           <div className="flex items-center gap-3">
//             <div className="h-10 w-10 bg-purple-50 flex items-center justify-center">
//               <CheckCircle className="h-5 w-5 text-purple-600" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-600">Shortlisted</p>
//               <p className="text-xl font-bold text-gray-900">
//                 {referrals.filter(r => r.status === 'shortlisted').length}
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="bg-white border border-gray-200 p-5">
//           <div className="flex items-center gap-3">
//             <div className="h-10 w-10 bg-green-50 flex items-center justify-center">
//               <CheckCircle className="h-5 w-5 text-green-600" />
//             </div>
//             <div>
//               <p className="text-sm text-gray-600">Selected</p>
//               <p className="text-xl font-bold text-gray-900">
//                 {referrals.filter(r => r.status === 'selected').length}
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Job Description */}
//       <div className="bg-white border border-gray-200 p-5">
//         <h2 className="text-base font-semibold text-gray-900 mb-4">Job Description</h2>
//         <div className="text-sm text-gray-700 whitespace-pre-wrap">{job.description}</div>
//       </div>

//       {/* Requirements */}
//       <div className="bg-white border border-gray-200 p-5">
//         <h2 className="text-base font-semibold text-gray-900 mb-4">Requirements</h2>
//         <div className="text-sm text-gray-700 whitespace-pre-wrap">{job.requirements}</div>
//       </div>

//       {/* Referrals */}
//       <div className="bg-white border border-gray-200">
//         <div className="p-5 border-b border-gray-200 flex items-center justify-between">
//           <div>
//             <h2 className="text-base font-semibold text-gray-900">Referrals</h2>
//             <p className="text-sm text-gray-600 mt-1">{referrals.length} candidates referred</p>
//           </div>
//         </div>

//         {referrals.length === 0 ? (
//           <div className="p-12 text-center">
//             <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
//             <h3 className="text-sm font-medium text-gray-900 mb-2">No referrals yet</h3>
//             <p className="text-sm text-gray-600">This position hasn't received any referrals</p>
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead className="bg-gray-50 border-b border-gray-200">
//                 <tr>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Candidate</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Email</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Phone</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Referred By</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Date</th>
//                   <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Action</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-200">
//                 {referrals.map((referral) => (
//                   <tr key={referral.id} className="hover:bg-gray-50 transition-colors">
//                     <td className="px-5 py-4">
//                       <span className="text-sm text-gray-900">{referral.candidate_name}</span>
//                     </td>
//                     <td className="px-5 py-4">
//                       <span className="text-sm text-gray-600">{referral.candidate_email}</span>
//                     </td>
//                     <td className="px-5 py-4">
//                       <span className="text-sm text-gray-600">{referral.candidate_phone}</span>
//                     </td>
//                     <td className="px-5 py-4">
//                       <span className="text-sm text-gray-600">{referral.referred_by_name}</span>
//                     </td>
//                     <td className="px-5 py-4">{getStatusBadge(referral.status)}</td>
//                     <td className="px-5 py-4">
//                       <span className="text-sm text-gray-600">
//                         {new Date(referral.submitted_at).toLocaleDateString()}
//                       </span>
//                     </td>
//                     <td className="px-5 py-4">
//                       <button
//                         onClick={() => navigate(`/referrals/${referral.id}`)}
//                         className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
//                       >
//                         view
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>

//       {/* Delete Confirmation Modal */}
//       {showDeleteModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white p-6 max-w-md w-full mx-4">
//             <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete Job</h3>
//             <p className="text-sm text-gray-600 mb-6">
//               Are you sure you want to delete this job? This action cannot be undone and will also remove all associated referrals.
//             </p>
//             <div className="flex items-center justify-end gap-3">
//               <button
//                 onClick={() => setShowDeleteModal(false)}
//                 className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
//                 disabled={deleteLoading}
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleDelete}
//                 disabled={deleteLoading}
//                 className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-50"
//               >
//                 {deleteLoading ? (
//                   <>
//                     <Loader className="h-4 w-4 animate-spin" />
//                     Deleting...
//                   </>
//                 ) : (
//                   <>
//                     <Trash2 className="h-4 w-4" />
//                     Delete Job
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// });

// JobDetail.displayName = 'JobDetail';

// export default JobDetail;


import { memo, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, Edit2, Trash2, Users, Briefcase, 
  Calendar, Clock, Loader2, AlertCircle, Eye, FileText, Download, Zap
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const API_BASE_URL = 'http://localhost:8000/api';

interface Job {
  id: number;
  title: string;
  job_title?: string;
  department: string;
  experience_required: string;
  experience_range?: string;
  status: string;
  employment_type: string;
  recruitment_type: string;
  job_description_file?: string;
  created_at: string;
  updated_at: string;
}

interface Referral {
  id: number;
  candidate_name: string;
  candidate_email: string;
  candidate_phone: string;
  status: string;
  submitted_at: string;
  referred_by_name: string;
}

const JobDetail = memo(() => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuthStore();
  
  const [job, setJob] = useState<Job | null>(null);
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (id) {
      fetchJobDetails();
      fetchJobReferrals();
    }
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Failed to fetch job details');
      const data = await response.json();
      setJob(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const fetchJobReferrals = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/jobs/${id}/referrals`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (response.ok) {
        const data = await response.json();
        setReferrals(data);
      }
    } catch (err) {
      console.error('Error fetching referrals:', err);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleteLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) throw new Error('Failed to delete job');
      navigate('/jobs');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setDeleteLoading(false);
      setShowDeleteModal(false);
    }
  };

  const getStatusStyle = (status: string) => {
    const styles: Record<string, { bg: string; text: string; label: string }> = {
      open: { bg: 'bg-[#d5f5e3]', text: 'text-[rgb(0,128,77)]', label: 'Open' },
      closed: { bg: 'bg-[#f5f5f5]', text: 'text-[#545b64]', label: 'Closed' },
      on_hold: { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]', label: 'On Hold' },
      pending: { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]', label: 'Pending' },
      submitted: { bg: 'bg-[#e7f3ff]', text: 'text-[#0073bb]', label: 'Submitted' },
      under_review: { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]', label: 'Under Review' },
      shortlisted: { bg: 'bg-[#f3e8ff]', text: 'text-[#7c3aed]', label: 'Shortlisted' },
      selected: { bg: 'bg-[#d5f5e3]', text: 'text-[rgb(0,128,77)]', label: 'Selected' },
      rejected: { bg: 'bg-[#fef2f2]', text: 'text-[#c0392b]', label: 'Rejected' },
    };
    return styles[status] || styles.open;
  };

  const getEmploymentTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      full_time: 'Full Time',
      contract: 'Contract',
      other: 'Other',
    };
    return labels[type] || type;
  };

  const getRecruitmentTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      urgent: 'Urgent',
      high_priority: 'High Priority',
      normal: 'Normal',
      low_priority: 'Low Priority',
    };
    return labels[type] || type;
  };

  const getRecruitmentTypeStyle = (type: string) => {
    const styles: Record<string, { bg: string; text: string }> = {
      urgent: { bg: 'bg-[#fef2f2]', text: 'text-[#c0392b]' },
      high_priority: { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]' },
      normal: { bg: 'bg-[#e7f3ff]', text: 'text-[#0073bb]' },
      low_priority: { bg: 'bg-[#f5f5f5]', text: 'text-[#545b64]' },
    };
    return styles[type] || styles.normal;
  };

  const canEdit = user?.role === 'admin' || user?.role === 'hr' || user?.role === 'hiring_manager';

  if (loading) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/jobs')} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold text-[#16191f]">Job Details</h1>
        </div>
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="h-8 w-8 text-[rgb(0,128,77)] animate-spin" />
            <p className="text-sm text-[#545b64]">Loading job details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/jobs')} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold text-[#16191f]">Job Not Found</h1>
        </div>
        <div className="bg-[#fef2f2] border border-[#f5c6cb] rounded-[5px] p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-[#c0392b]" />
            <p className="text-sm text-[#c0392b]">{error || 'Job not found'}</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/jobs')}
          className="mt-4 px-4 py-2 bg-[rgb(0,128,77)] hover:bg-[rgb(0,110,65)] text-white text-sm font-medium rounded-[5px] cursor-pointer"
        >
          Back to Jobs
        </button>
      </div>
    );
  }

  const jobTitle = job.title || job.job_title || 'Untitled Job';
  const experienceRange = job.experience_required || job.experience_range || '-';
  const jobStatusStyle = getStatusStyle(job.status);
  const recruitmentStyle = getRecruitmentTypeStyle(job.recruitment_type);

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <button onClick={() => navigate('/jobs')} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer mt-1">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-lg font-bold text-[#16191f]">{jobTitle}</h1>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${jobStatusStyle.bg} ${jobStatusStyle.text}`}>
                {jobStatusStyle.label}
              </span>
              {job.recruitment_type === 'urgent' && (
                <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${recruitmentStyle.bg} ${recruitmentStyle.text} flex items-center gap-1`}>
                  <Zap className="h-2.5 w-2.5" />
                  Urgent
                </span>
              )}
            </div>
            <p className="text-xs text-[#545b64]">
              Posted on {new Date(job.created_at).toLocaleDateString()}
            </p>
          </div>
        </div>

        {canEdit && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate(`/jobs/${id}/edit`)}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-[#16191f] bg-white border border-[#d5d5d5] rounded-[5px] hover:bg-[#fafafa] transition-colors cursor-pointer"
            >
              <Edit2 className="h-4 w-4" />
              Edit
            </button>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-[#c0392b] hover:bg-[#a93226] rounded-[5px] transition-colors cursor-pointer"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
        )}
      </div>

      {/* Stats Bar */}
      <div className="flex items-center gap-4 text-sm border-b border-[#d5d5d5] pb-4 mb-5">
        <div className="flex items-center gap-2">
          <span className="text-[#545b64]">Total Referrals:</span>
          <span className="font-bold text-[#16191f]">{referrals.length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#545b64]">Shortlisted:</span>
          <span className="font-bold text-[#7c3aed]">{referrals.filter(r => r.status === 'shortlisted').length}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#545b64]">Selected:</span>
          <span className="font-bold text-[rgb(0,128,77)]">{referrals.filter(r => r.status === 'selected').length}</span>
        </div>
      </div>

      {/* Job Details Card */}
      <div className="bg-white border border-[#d5d5d5] rounded-[5px] mb-5">
        <div className="border-b border-[#d5d5d5] px-4 py-3">
          <h2 className="text-sm font-bold text-[#16191f]">Job Information</h2>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <p className="text-[10px] font-bold text-[#545b64] uppercase tracking-wide mb-1">Department</p>
              <div className="flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-[#888]" />
                <span className="text-sm text-[#16191f]">{job.department || '-'}</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#545b64] uppercase tracking-wide mb-1">Experience</p>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#888]" />
                <span className="text-sm text-[#16191f]">{experienceRange}</span>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#545b64] uppercase tracking-wide mb-1">Status</p>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${jobStatusStyle.bg} ${jobStatusStyle.text}`}>
                {jobStatusStyle.label}
              </span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#545b64] uppercase tracking-wide mb-1">Employment Type</p>
              <span className="text-sm text-[#16191f]">{getEmploymentTypeLabel(job.employment_type)}</span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#545b64] uppercase tracking-wide mb-1">Recruitment Type</p>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${recruitmentStyle.bg} ${recruitmentStyle.text}`}>
                {getRecruitmentTypeLabel(job.recruitment_type)}
              </span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-[#545b64] uppercase tracking-wide mb-1">Created</p>
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#888]" />
                <span className="text-sm text-[#16191f]">{new Date(job.created_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Job Description File */}
      {job.job_description_file && (
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] mb-5">
          <div className="border-b border-[#d5d5d5] px-4 py-3">
            <h2 className="text-sm font-bold text-[#16191f]">Job Description File</h2>
          </div>
          <div className="p-4">
            <a
              href={`${API_BASE_URL}${job.job_description_file}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 p-3 bg-[#e7f3ff] border border-[#0073bb] rounded-[5px] hover:bg-[#d4ebff] transition-colors cursor-pointer"
            >
              <FileText className="h-5 w-5 text-[#0073bb]" />
              <div className="flex-1">
                <p className="text-sm font-medium text-[#16191f]">{job.job_description_file.split('/').pop()}</p>
                <p className="text-xs text-[#545b64]">Click to view or download</p>
              </div>
              <Download className="h-4 w-4 text-[#0073bb]" />
            </a>
          </div>
        </div>
      )}

      {/* Referrals Table */}
      <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
        <div className="border-b border-[#d5d5d5] px-4 py-3 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-[#16191f]">Referrals</h2>
            <p className="text-xs text-[#545b64] mt-0.5">{referrals.length} candidates referred</p>
          </div>
        </div>

        {referrals.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-4 bg-[#f5f5f5] rounded-full flex items-center justify-center">
              <Users className="h-7 w-7 text-[#aab7b8]" />
            </div>
            <h3 className="text-sm font-bold text-[#16191f] mb-1">No referrals yet</h3>
            <p className="text-sm text-[#545b64]">This position hasn't received any referrals</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#fafafa] border-b border-[#e8e8e8]">
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Candidate</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Email</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Phone</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Referred By</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Status</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Date</th>
                  <th className="px-4 py-2 text-left text-xs font-bold text-[#545b64] uppercase tracking-wide">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e8e8e8]">
                {referrals.map((referral) => {
                  const refStatusStyle = getStatusStyle(referral.status);
                  return (
                    <tr key={referral.id} className="hover:bg-[#fafafa] transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-[rgb(0,128,77)] rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0">
                            {referral.candidate_name?.charAt(0)?.toUpperCase() || 'C'}
                          </div>
                          <span className="text-sm font-medium text-[#16191f]">{referral.candidate_name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-[#0073bb]">{referral.candidate_email}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-[#545b64]">{referral.candidate_phone || '-'}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-[#545b64]">{referral.referred_by_name || '-'}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${refStatusStyle.bg} ${refStatusStyle.text}`}>
                          {refStatusStyle.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-[#545b64]">
                          {referral.submitted_at ? new Date(referral.submitted_at).toLocaleDateString() : '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => navigate(`/referrals/${referral.id}`)}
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

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-[5px] p-6 max-w-md w-full mx-4 shadow-xl">
            <h3 className="text-lg font-bold text-[#16191f] mb-2">Delete Job</h3>
            <p className="text-sm text-[#545b64] mb-6">
              Are you sure you want to delete this job? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 text-sm font-medium text-[#16191f] bg-white border border-[#d5d5d5] rounded-[5px] hover:bg-[#fafafa] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleteLoading}
                className="px-4 py-2 text-sm font-medium text-white bg-[#c0392b] hover:bg-[#a93226] rounded-[5px] transition-colors cursor-pointer disabled:opacity-50"
              >
                {deleteLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default JobDetail;