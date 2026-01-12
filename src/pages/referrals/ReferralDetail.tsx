// import { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { ArrowLeft, Edit, Trash2, Download, User, Mail, Phone, Briefcase, Calendar, FileText, Image as ImageIcon, Loader, AlertCircle, CheckCircle } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';

// const API_BASE_URL = 'http://localhost:8000/api';

// const ReferralDetail = () => {
//   const navigate = useNavigate();
//   const { id } = useParams<{ id: string }>();
//   const { user } = useAuthStore();

//   const [referral, setReferral] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [deleteLoading, setDeleteLoading] = useState(false);

//   useEffect(() => {
//     fetchReferralDetails();
//   }, [id]);

//   const fetchReferralDetails = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/referrals/${id}`, {
//         headers: { 'Authorization': `Bearer ${token}` },
//       });

//       if (response.ok) {
//         const data = await response.json();
//         setReferral(data);
//       } else {
//         setError('Failed to load referral details');
//       }
//     } catch (err) {
//       console.error('Error:', err);
//       setError('An error occurred while loading referral details');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async () => {
//     if (!window.confirm('Are you sure you want to delete this referral? This action cannot be undone.')) {
//       return;
//     }

//     setDeleteLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/referrals/${id}`, {
//         method: 'DELETE',
//         headers: { 'Authorization': `Bearer ${token}` },
//       });

//       if (response.ok) {
//         navigate('/referrals');
//       } else {
//         setError('Failed to delete referral');
//       }
//     } catch (err) {
//       console.error('Error deleting referral:', err);
//       setError('An error occurred while deleting the referral');
//     } finally {
//       setDeleteLoading(false);
//     }
//   };

//   const getStatusBadge = (status: string) => {
//     const statusConfig: any = {
//       submitted: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'SUBMITTED', icon: AlertCircle },
//       under_review: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'UNDER REVIEW', icon: AlertCircle },
//       shortlisted: { bg: 'bg-purple-100', text: 'text-purple-700', label: 'SHORTLISTED', icon: CheckCircle },
//       selected: { bg: 'bg-green-100', text: 'text-green-700', label: 'SELECTED', icon: CheckCircle },
//       rejected: { bg: 'bg-red-100', text: 'text-red-700', label: 'REJECTED', icon: AlertCircle },
//     };

//     const config = statusConfig[status] || statusConfig.submitted;
//     const Icon = config.icon;

//     return (
//       <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium ${config.bg} ${config.text}`}>
//         <Icon className="h-3.5 w-3.5" />
//         {config.label}
//       </span>
//     );
//   };

//   if (loading) {
//     return (
//       <div className="space-y-5">
//         <div className="flex items-center gap-4">
//           <button onClick={() => navigate('/referrals')} className="p-2 hover:bg-gray-100 transition-colors">
//             <ArrowLeft className="h-5 w-5 text-gray-600" />
//           </button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Referral Details</h1>
//           </div>
//         </div>
//         <div className="flex items-center justify-center py-12">
//           <Loader className="h-8 w-8 animate-spin" style={{ color: 'rgb(0, 163, 97)' }} />
//         </div>
//       </div>
//     );
//   }

//   if (error || !referral) {
//     return (
//       <div className="space-y-5">
//         <div className="flex items-center gap-4">
//           <button onClick={() => navigate('/referrals')} className="p-2 hover:bg-gray-100 transition-colors">
//             <ArrowLeft className="h-5 w-5 text-gray-600" />
//           </button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Referral Not Found</h1>
//           </div>
//         </div>
//         <div className="bg-red-50 border border-red-200 p-4">
//           <div className="flex items-center gap-3">
//             <AlertCircle className="h-5 w-5 text-red-600" />
//             <p className="text-sm text-red-700">{error || 'Referral not found'}</p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-5">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-4">
//           <button onClick={() => navigate('/referrals')} className="p-2 hover:bg-gray-100 transition-colors">
//             <ArrowLeft className="h-5 w-5 text-gray-600" />
//           </button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Referral Details</h1>
//             <p className="text-sm text-gray-600 mt-1">View and manage referral information</p>
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             onClick={() => navigate(`/referrals/${id}/edit`)}
//             className="flex items-center gap-2 px-4 py-2 text-sm bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
//           >
//             <Edit className="h-4 w-4" />
//             Edit
//           </button>
//           {(user?.role === 'admin' || user?.role === 'hr') && (
//             <button
//               onClick={handleDelete}
//               disabled={deleteLoading}
//               className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-red-600 hover:bg-red-700 transition-colors disabled:opacity-50"
//             >
//               {deleteLoading ? (
//                 <Loader className="h-4 w-4 animate-spin" />
//               ) : (
//                 <Trash2 className="h-4 w-4" />
//               )}
//               Delete
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
//         {/* Left Column - Main Info */}
//         <div className="lg:col-span-2 space-y-5">
//           {/* Candidate Information */}
//           <div className="bg-white border border-gray-200 p-5">
//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-base font-semibold text-gray-900">Candidate Information</h2>
//               {getStatusBadge(referral.status)}
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex items-start gap-3">
//                 <User className="h-5 w-5 text-gray-400 mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-xs text-gray-500 mb-1">Candidate Name</p>
//                   <p className="text-sm font-medium text-gray-900">{referral.candidate_name}</p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3">
//                 <Mail className="h-5 w-5 text-gray-400 mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-xs text-gray-500 mb-1">Email</p>
//                   <p className="text-sm font-medium text-gray-900 break-all">{referral.candidate_email}</p>
//                 </div>
//               </div>

//               {referral.candidate_phone && (
//                 <div className="flex items-start gap-3">
//                   <Phone className="h-5 w-5 text-gray-400 mt-0.5" />
//                   <div className="flex-1">
//                     <p className="text-xs text-gray-500 mb-1">Phone</p>
//                     <p className="text-sm font-medium text-gray-900">{referral.candidate_phone}</p>
//                   </div>
//                 </div>
//               )}

//               <div className="flex items-start gap-3">
//                 <Briefcase className="h-5 w-5 text-gray-400 mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-xs text-gray-500 mb-1">Department</p>
//                   <p className="text-sm font-medium text-gray-900">{referral.department || 'Not specified'}</p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3">
//                 <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-xs text-gray-500 mb-1">Experience</p>
//                   <p className="text-sm font-medium text-gray-900">{referral.experience || 'Not specified'}</p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3">
//                 <FileText className="h-5 w-5 text-gray-400 mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-xs text-gray-500 mb-1">Skills</p>
//                   <p className="text-sm font-medium text-gray-900">{referral.skills || 'Not specified'}</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Job Information */}
//           <div className="bg-white border border-gray-200 p-5">
//             <h2 className="text-base font-semibold text-gray-900 mb-4">Job Information</h2>
            
//             <div className="flex items-start gap-3">
//               <Briefcase className="h-5 w-5 text-gray-400 mt-0.5" />
//               <div className="flex-1">
//                 <p className="text-xs text-gray-500 mb-1">Applied For</p>
//                 <p className="text-sm font-medium text-gray-900">{referral.job_title || 'No job assigned'}</p>
//               </div>
//             </div>
//           </div>

//           {/* About Candidate */}
//           {referral.about_candidate && (
//             <div className="bg-white border border-gray-200 p-5">
//               <h2 className="text-base font-semibold text-gray-900 mb-4">About Candidate</h2>
//               <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{referral.about_candidate}</p>
//             </div>
//           )}

//           {/* Notes */}
//           {referral.notes && (
//             <div className="bg-white border border-gray-200 p-5">
//               <h2 className="text-base font-semibold text-gray-900 mb-4">Internal Notes</h2>
//               <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{referral.notes}</p>
//             </div>
//           )}
//         </div>

//         {/* Right Column - Files & Metadata */}
//         <div className="space-y-5">
//           {/* Files */}
//           <div className="bg-white border border-gray-200 p-5">
//             <h2 className="text-base font-semibold text-gray-900 mb-4">Attachments</h2>
            
//             <div className="space-y-3">
//               {/* Resume */}
//               {referral.resume_url && (
//                 <div className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors">
//                   <div className="flex items-center gap-3 flex-1 min-w-0">
//                     <FileText className="h-5 w-5 text-gray-400 flex-shrink-0" />
//                     <div className="flex-1 min-w-0">
//                       <p className="text-sm font-medium text-gray-900">Resume</p>
//                       <p className="text-xs text-gray-500">PDF Document</p>
//                     </div>
//                   </div>
//                   <a
//                     href={referral.resume_url}
//                     download
//                     className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors flex-shrink-0"
//                     title="Download Resume"
//                   >
//                     <Download className="h-4 w-4" />
//                   </a>
//                 </div>
//               )}

//               {/* Photo */}
//               {referral.candidate_photo_url && (
//                 <div className="border border-gray-200 overflow-hidden">
//                   <div className="flex items-center gap-2 p-3 bg-gray-50 border-b border-gray-200">
//                     <ImageIcon className="h-4 w-4 text-gray-400" />
//                     <p className="text-sm font-medium text-gray-900">Candidate Photo</p>
//                   </div>
//                   <div className="p-3">
//                     <img
//                       src={referral.candidate_photo_url}
//                       alt="Candidate"
//                       className="w-full h-48 object-cover"
//                     />
//                   </div>
//                 </div>
//               )}

//               {!referral.resume_url && !referral.candidate_photo_url && (
//                 <div className="text-center py-8">
//                   <FileText className="h-12 w-12 text-gray-300 mx-auto mb-2" />
//                   <p className="text-sm text-gray-500">No attachments</p>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Timeline */}
//           <div className="bg-white border border-gray-200 p-5">
//             <h2 className="text-base font-semibold text-gray-900 mb-4">Timeline</h2>
            
//             <div className="space-y-4">
//               <div>
//                 <p className="text-xs text-gray-500 mb-1">Submitted On</p>
//                 <p className="text-sm font-medium text-gray-900">
//                   {new Date(referral.created_at).toLocaleDateString('en-US', {
//                     year: 'numeric',
//                     month: 'long',
//                     day: 'numeric'
//                   })}
//                 </p>
//                 <p className="text-xs text-gray-500 mt-0.5">
//                   {new Date(referral.created_at).toLocaleTimeString('en-US', {
//                     hour: '2-digit',
//                     minute: '2-digit'
//                   })}
//                 </p>
//               </div>

//               <div className="border-t border-gray-200 pt-4">
//                 <p className="text-xs text-gray-500 mb-1">Last Updated</p>
//                 <p className="text-sm font-medium text-gray-900">
//                   {new Date(referral.updated_at).toLocaleDateString('en-US', {
//                     year: 'numeric',
//                     month: 'long',
//                     day: 'numeric'
//                   })}
//                 </p>
//                 <p className="text-xs text-gray-500 mt-0.5">
//                   {new Date(referral.updated_at).toLocaleTimeString('en-US', {
//                     hour: '2-digit',
//                     minute: '2-digit'
//                   })}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Referred By */}
//           <div className="bg-white border border-gray-200 p-5">
//             <h2 className="text-base font-semibold text-gray-900 mb-4">Referral Info</h2>
            
//             <div className="flex items-start gap-3">
//               <User className="h-5 w-5 text-gray-400 mt-0.5" />
//               <div className="flex-1">
//                 <p className="text-xs text-gray-500 mb-1">Referred By</p>
//                 <p className="text-sm font-medium text-gray-900">{user?.full_name || 'Unknown'}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ReferralDetail;

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2, Download, User, Mail, Phone, Briefcase, Calendar, FileText, Image as ImageIcon, Loader2, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const API_BASE_URL = 'http://localhost:8000/api';

const ReferralDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuthStore();

  const [referral, setReferral] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    fetchReferralDetails();
  }, [id]);

  const fetchReferralDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/referrals/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setReferral(data);
      } else {
        setError('Failed to load referral details');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('An error occurred while loading referral details');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this referral? This action cannot be undone.')) {
      return;
    }

    setDeleteLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/referrals/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        navigate('/referrals');
      } else {
        setError('Failed to delete referral');
      }
    } catch (err) {
      console.error('Error deleting referral:', err);
      setError('An error occurred while deleting the referral');
    } finally {
      setDeleteLoading(false);
    }
  };

  const getStatusStyle = (status: string) => {
    const styles: Record<string, { bg: string; text: string; label: string }> = {
      pending: { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]', label: 'Pending' },
      submitted: { bg: 'bg-[#e7f3ff]', text: 'text-[#0073bb]', label: 'Submitted' },
      under_review: { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]', label: 'Under Review' },
      shortlisted: { bg: 'bg-[#f3e8ff]', text: 'text-[#7c3aed]', label: 'Shortlisted' },
      selected: { bg: 'bg-[#d5f5e3]', text: 'text-[rgb(0,128,77)]', label: 'Selected' },
      rejected: { bg: 'bg-[#fef2f2]', text: 'text-[#c0392b]', label: 'Rejected' },
    };
    return styles[status] || styles.pending;
  };

  if (loading) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/referrals')} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold text-[#16191f]">Referral Details</h1>
        </div>
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="h-8 w-8 text-[rgb(0,128,77)] animate-spin" />
            <p className="text-sm text-[#545b64]">Loading referral details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !referral) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/referrals')} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold text-[#16191f]">Referral Not Found</h1>
        </div>
        <div className="bg-[#fef2f2] border border-[#f5c6cb] rounded-[5px] p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-[#c0392b]" />
            <p className="text-sm text-[#c0392b]">{error || 'Referral not found'}</p>
          </div>
        </div>
      </div>
    );
  }

  const statusStyle = getStatusStyle(referral.status);

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/referrals')} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-[#16191f]">Referral Details</h1>
            <p className="text-xs text-[#545b64] mt-0.5">View and manage referral information</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/referrals/${id}/edit`)}
            className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-[#16191f] bg-white border border-[#d5d5d5] rounded-[5px] hover:bg-[#fafafa] transition-colors cursor-pointer"
          >
            <Edit className="h-4 w-4" />
            Edit
          </button>
          {(user?.role === 'admin' || user?.role === 'hr') && (
            <button
              onClick={handleDelete}
              disabled={deleteLoading}
              className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white bg-[#c0392b] hover:bg-[#a93226] rounded-[5px] transition-colors cursor-pointer disabled:opacity-50"
            >
              {deleteLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
              Delete
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left Column - Main Info */}
        <div className="lg:col-span-2 space-y-5">
          {/* Candidate Information */}
          <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
            <div className="border-b border-[#d5d5d5] px-4 py-3 flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#16191f]">Candidate Information</h2>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${statusStyle.bg} ${statusStyle.text}`}>
                {statusStyle.label}
              </span>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <User className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Candidate Name</p>
                    <p className="text-sm text-[#16191f]">{referral.candidate_name}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#0073bb] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Email</p>
                    <p className="text-sm text-[#0073bb] break-all">{referral.candidate_email}</p>
                  </div>
                </div>

                {referral.candidate_phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Phone</p>
                      <p className="text-sm text-[#16191f]">{referral.candidate_phone}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Briefcase className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Department</p>
                    <p className="text-sm text-[#16191f]">{referral.department || '-'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Experience</p>
                    <p className="text-sm text-[#16191f]">{referral.experience || '-'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FileText className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Skills</p>
                    {referral.skills ? (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {referral.skills.split(',').map((skill: string, idx: number) => (
                          <span key={idx} className="px-1.5 py-0.5 bg-[#f5f5f5] text-[#545b64] text-[10px] rounded">
                            {skill.trim()}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-[#16191f]">-</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Job Information */}
          <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
            <div className="border-b border-[#d5d5d5] px-4 py-3">
              <h2 className="text-sm font-bold text-[#16191f]">Job Information</h2>
            </div>
            <div className="p-4">
              <div className="flex items-start gap-3">
                <Briefcase className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Applied For</p>
                  <p className="text-sm text-[#16191f]">{referral.job_title || 'No job assigned'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* About Candidate */}
          {referral.about_candidate && (
            <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
              <div className="border-b border-[#d5d5d5] px-4 py-3">
                <h2 className="text-sm font-bold text-[#16191f]">About Candidate</h2>
              </div>
              <div className="p-4">
                <p className="text-sm text-[#545b64] whitespace-pre-wrap leading-relaxed">{referral.about_candidate}</p>
              </div>
            </div>
          )}

          {/* Notes */}
          {referral.notes && (
            <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
              <div className="border-b border-[#d5d5d5] px-4 py-3">
                <h2 className="text-sm font-bold text-[#16191f]">Internal Notes</h2>
              </div>
              <div className="p-4">
                <p className="text-sm text-[#545b64] whitespace-pre-wrap leading-relaxed">{referral.notes}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Files & Metadata */}
        <div className="space-y-5">
          {/* Attachments */}
          <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
            <div className="border-b border-[#d5d5d5] px-4 py-3">
              <h2 className="text-sm font-bold text-[#16191f]">Attachments</h2>
            </div>
            <div className="p-4 space-y-3">
              {/* Resume */}
              {referral.resume_url ? (
                <div className="flex items-center justify-between p-3 bg-[#fafafa] border border-[#e8e8e8] rounded-[5px] hover:bg-[#f5f5f5] transition-colors">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <FileText className="h-5 w-5 text-[#888] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#16191f]">Resume</p>
                      <p className="text-xs text-[#545b64]">PDF Document</p>
                    </div>
                  </div>
                  <a
                    href={referral.resume_url}
                    download
                    className="p-2 text-[#545b64] hover:text-[rgb(0,128,77)] hover:bg-[#d5f5e3] rounded-[5px] transition-colors cursor-pointer shrink-0"
                    title="Download Resume"
                  >
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              ) : (
                <div className="p-3 bg-[#fafafa] border border-[#e8e8e8] rounded-[5px] text-center">
                  <FileText className="h-5 w-5 text-[#ccc] mx-auto mb-1" />
                  <p className="text-xs text-[#888]">No resume uploaded</p>
                </div>
              )}

              {/* Photo */}
              {referral.candidate_photo_url ? (
                <div className="border border-[#e8e8e8] rounded-[5px] overflow-hidden">
                  <div className="flex items-center gap-2 px-3 py-2 bg-[#fafafa] border-b border-[#e8e8e8]">
                    <ImageIcon className="h-4 w-4 text-[#888]" />
                    <p className="text-sm font-medium text-[#16191f]">Candidate Photo</p>
                  </div>
                  <div className="p-3">
                    <img
                      src={referral.candidate_photo_url}
                      alt="Candidate"
                      className="w-full h-48 object-cover rounded-[5px]"
                    />
                  </div>
                </div>
              ) : (
                <div className="p-3 bg-[#fafafa] border border-[#e8e8e8] rounded-[5px] text-center">
                  <ImageIcon className="h-5 w-5 text-[#ccc] mx-auto mb-1" />
                  <p className="text-xs text-[#888]">No photo uploaded</p>
                </div>
              )}
            </div>
          </div>

          {/* Referral Info */}
          <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
            <div className="border-b border-[#d5d5d5] px-4 py-3">
              <h2 className="text-sm font-bold text-[#16191f]">Referral Info</h2>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Referred By</p>
                {/* <p className="text-sm text-[#16191f]">{referral.referred_by || user?.name || '-'}</p> */}
              </div>
              <div>
                <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Submitted On</p>
                <p className="text-sm text-[#16191f]">
                  {referral.created_at ? new Date(referral.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Last Updated</p>
                <p className="text-sm text-[#16191f]">
                  {referral.updated_at ? new Date(referral.updated_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  }) : '-'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferralDetail;