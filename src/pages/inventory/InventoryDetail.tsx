// import { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { ArrowLeft, Edit, Trash2, Package, Calendar, User, AlertCircle, Loader, CheckCircle } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';

// const API_BASE_URL = 'http://localhost:8000/api';

// const InventoryDetail = () => {
//   const navigate = useNavigate();
//   const { id } = useParams<{ id: string }>();
//   const { user } = useAuthStore();

//   const [asset, setAsset] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [deleteLoading, setDeleteLoading] = useState(false);

//   useEffect(() => {
//     if (id) {
//       fetchAssetDetails();
//     }
//   }, [id]);

//   const fetchAssetDetails = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
//         headers: { 
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (response.ok) {
//         const data = await response.json();
//         setAsset(data);
//         setError('');
//       } else {
//         if (response.status === 404) {
//           setError('Asset not found');
//         } else {
//           setError('Failed to load asset details');
//         }
//       }
//     } catch (err) {
//       console.error('Error fetching asset:', err);
//       setError('Network error. Please check if the backend is running.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDelete = async () => {
//     if (!window.confirm('Are you sure you want to delete this asset? This action cannot be undone.')) {
//       return;
//     }

//     setDeleteLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
//         method: 'DELETE',
//         headers: { 
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//       });

//       if (response.ok) {
//         navigate('/inventory');
//       } else {
//         setError('Failed to delete asset');
//       }
//     } catch (err) {
//       console.error('Error deleting asset:', err);
//       setError('An error occurred while deleting the asset');
//     } finally {
//       setDeleteLoading(false);
//     }
//   };

//   const getStatusBadge = (status: string) => {
//     const statusConfig: any = {
//       available: { bg: 'bg-green-100', text: 'text-green-700', label: 'AVAILABLE', icon: CheckCircle },
//       assigned: { bg: 'bg-blue-100', text: 'text-blue-700', label: 'ASSIGNED', icon: Package },
//       in_repair: { bg: 'bg-yellow-100', text: 'text-yellow-700', label: 'IN REPAIR', icon: AlertCircle },
//       retired: { bg: 'bg-gray-100', text: 'text-gray-700', label: 'RETIRED', icon: AlertCircle },
//     };

//     const config = statusConfig[status] || statusConfig.available;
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
//           <button onClick={() => navigate('/inventory')} className="p-2 hover:bg-gray-100 transition-colors">
//             <ArrowLeft className="h-5 w-5 text-gray-600" />
//           </button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Asset Details</h1>
//           </div>
//         </div>
//         <div className="flex items-center justify-center py-12">
//           <Loader className="h-8 w-8 animate-spin" style={{ color: 'rgb(0, 163, 97)' }} />
//         </div>
//       </div>
//     );
//   }

//   if (error || !asset) {
//     return (
//       <div className="space-y-5">
//         <div className="flex items-center gap-4">
//           <button onClick={() => navigate('/inventory')} className="p-2 hover:bg-gray-100 transition-colors">
//             <ArrowLeft className="h-5 w-5 text-gray-600" />
//           </button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Asset Not Found</h1>
//           </div>
//         </div>
//         <div className="bg-red-50 border border-red-200 p-4">
//           <div className="flex items-center gap-3">
//             <AlertCircle className="h-5 w-5 text-red-600" />
//             <div>
//               <h3 className="text-sm font-semibold text-red-900">Error Loading Asset</h3>
//               <p className="text-sm text-red-700 mt-1">{error || 'Asset not found'}</p>
//             </div>
//           </div>
//         </div>
//         <button
//           onClick={() => navigate('/inventory')}
//           className="px-4 py-2 text-sm text-white"
//           style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//         >
//           Back to Inventory
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-5">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-4">
//           <button onClick={() => navigate('/inventory')} className="p-2 hover:bg-gray-100 transition-colors">
//             <ArrowLeft className="h-5 w-5 text-gray-600" />
//           </button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Asset Details</h1>
//             <p className="text-sm text-gray-600 mt-1">View and manage asset information</p>
//           </div>
//         </div>

//         {(user?.role === 'admin' || user?.role === 'hr') && (
//           <div className="flex items-center gap-2">
//             <button
//               onClick={() => navigate(`/inventory/${id}/edit`)}
//               className="flex items-center gap-2 px-4 py-2 text-sm bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
//             >
//               <Edit className="h-4 w-4" />
//               Edit
//             </button>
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
//           </div>
//         )}
//       </div>

//       {/* Main Content */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
//         {/* Left Column - Main Info */}
//         <div className="lg:col-span-2 space-y-5">
//           {/* Asset Information */}
//           <div className="bg-white border border-gray-200 p-5">
//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-base font-semibold text-gray-900">Asset Information</h2>
//               {getStatusBadge(asset.status)}
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex items-start gap-3">
//                 <Package className="h-5 w-5 text-gray-400 mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-xs text-gray-500 mb-1">Category</p>
//                   <p className="text-sm font-medium text-gray-900">{asset.category || 'N/A'}</p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3">
//                 <Package className="h-5 w-5 text-gray-400 mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-xs text-gray-500 mb-1">Serial Number</p>
//                   <p className="text-sm font-medium text-gray-900">{asset.serial_number || 'N/A'}</p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3">
//                 <Package className="h-5 w-5 text-gray-400 mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-xs text-gray-500 mb-1">Model</p>
//                   <p className="text-sm font-medium text-gray-900">{asset.model || 'N/A'}</p>
//                 </div>
//               </div>

//               {asset.purchase_date && (
//                 <div className="flex items-start gap-3">
//                   <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
//                   <div className="flex-1">
//                     <p className="text-xs text-gray-500 mb-1">Purchase Date</p>
//                     <p className="text-sm font-medium text-gray-900">
//                       {new Date(asset.purchase_date).toLocaleDateString()}
//                     </p>
//                   </div>
//                 </div>
//               )}

//               {asset.warranty_expiry && (
//                 <div className="flex items-start gap-3">
//                   <Calendar className="h-5 w-5 text-gray-400 mt-0.5" />
//                   <div className="flex-1">
//                     <p className="text-xs text-gray-500 mb-1">Warranty Expiry</p>
//                     <p className="text-sm font-medium text-gray-900">
//                       {new Date(asset.warranty_expiry).toLocaleDateString()}
//                     </p>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Assignment Information */}
//           {asset.assigned_to_name && (
//             <div className="bg-white border border-gray-200 p-5">
//               <h2 className="text-base font-semibold text-gray-900 mb-4">Assignment Information</h2>
              
//               <div className="flex items-start gap-3">
//                 <User className="h-5 w-5 text-gray-400 mt-0.5" />
//                 <div className="flex-1">
//                   <p className="text-xs text-gray-500 mb-1">Assigned To</p>
//                   <p className="text-sm font-medium text-gray-900">{asset.assigned_to_name}</p>
//                   {asset.department && (
//                     <p className="text-xs text-gray-500 mt-1">{asset.department}</p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Notes */}
//           {asset.notes && (
//             <div className="bg-white border border-gray-200 p-5">
//               <h2 className="text-base font-semibold text-gray-900 mb-4">Notes</h2>
//               <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{asset.notes}</p>
//             </div>
//           )}
//         </div>

//         {/* Right Column - Timeline & Metadata */}
//         <div className="space-y-5">
//           {/* Timeline */}
//           <div className="bg-white border border-gray-200 p-5">
//             <h2 className="text-base font-semibold text-gray-900 mb-4">Timeline</h2>
            
//             <div className="space-y-4">
//               {asset.created_at && (
//                 <div>
//                   <p className="text-xs text-gray-500 mb-1">Created On</p>
//                   <p className="text-sm font-medium text-gray-900">
//                     {new Date(asset.created_at).toLocaleDateString('en-US', {
//                       year: 'numeric',
//                       month: 'long',
//                       day: 'numeric'
//                     })}
//                   </p>
//                   <p className="text-xs text-gray-500 mt-0.5">
//                     {new Date(asset.created_at).toLocaleTimeString('en-US', {
//                       hour: '2-digit',
//                       minute: '2-digit'
//                     })}
//                   </p>
//                 </div>
//               )}

//               {asset.updated_at && (
//                 <div className="border-t border-gray-200 pt-4">
//                   <p className="text-xs text-gray-500 mb-1">Last Updated</p>
//                   <p className="text-sm font-medium text-gray-900">
//                     {new Date(asset.updated_at).toLocaleDateString('en-US', {
//                       year: 'numeric',
//                       month: 'long',
//                       day: 'numeric'
//                     })}
//                   </p>
//                   <p className="text-xs text-gray-500 mt-0.5">
//                     {new Date(asset.updated_at).toLocaleTimeString('en-US', {
//                       hour: '2-digit',
//                       minute: '2-digit'
//                     })}
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Status Info */}
//           <div className="bg-white border border-gray-200 p-5">
//             <h2 className="text-base font-semibold text-gray-900 mb-4">Status Information</h2>
            
//             <div className="space-y-3">
//               <div>
//                 <p className="text-xs text-gray-500 mb-1">Current Status</p>
//                 {getStatusBadge(asset.status)}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default InventoryDetail;

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, Edit, Trash2, Loader2, AlertCircle, Package, 
  Monitor, Calendar, User, Mail, Clock, FileText 
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const API_BASE_URL = 'http://localhost:8000/api';

const InventoryDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuthStore();

  const [asset, setAsset] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    fetchAssetDetails();
  }, [id]);

  const fetchAssetDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setAsset(data);
      } else {
        setError('Failed to load asset details');
      }
    } catch (err) {
      console.error('Error:', err);
      setError('An error occurred while loading asset details');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this asset? This action cannot be undone.')) {
      return;
    }

    setDeleteLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        navigate('/inventory');
      } else {
        setError('Failed to delete asset');
      }
    } catch (err) {
      console.error('Error deleting asset:', err);
      setError('An error occurred while deleting the asset');
    } finally {
      setDeleteLoading(false);
    }
  };

  const getStatusStyle = (status: string) => {
    const styles: Record<string, { bg: string; text: string; label: string }> = {
      'In Use': { bg: 'bg-[#d5f5e3]', text: 'text-[rgb(0,128,77)]', label: 'In Use' },
      'InHouse': { bg: 'bg-[#e7f3ff]', text: 'text-[#0073bb]', label: 'In House' },
      'Transit': { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]', label: 'In Transit' },
      'Repair': { bg: 'bg-[#fff8e6]', text: 'text-[#d97706]', label: 'Under Repair' },
      'Damage': { bg: 'bg-[#fef2f2]', text: 'text-[#c0392b]', label: 'Damaged' },
    };
    return styles[status] || styles['InHouse'];
  };

  if (loading) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/inventory')} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold text-[#16191f]">Asset Details</h1>
        </div>
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="h-8 w-8 text-[rgb(0,128,77)] animate-spin" />
            <p className="text-sm text-[#545b64]">Loading asset details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !asset) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/inventory')} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold text-[#16191f]">Asset Not Found</h1>
        </div>
        <div className="bg-[#fef2f2] border border-[#f5c6cb] rounded-[5px] p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-[#c0392b]" />
            <p className="text-sm text-[#c0392b]">{error || 'Asset not found'}</p>
          </div>
        </div>
      </div>
    );
  }

  const statusStyle = getStatusStyle(asset.status);

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/inventory')} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-[#16191f]">Asset Details</h1>
            <p className="text-xs text-[#545b64] mt-0.5">View and manage asset information</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/inventory/${id}/edit`)}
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
          {/* Asset Information */}
          <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
            <div className="border-b border-[#d5d5d5] px-4 py-3 flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#16191f]">Asset Information</h2>
              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${statusStyle.bg} ${statusStyle.text}`}>
                {statusStyle.label}
              </span>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Package className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Category</p>
                    <p className="text-sm text-[#16191f]">{asset.category}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FileText className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Serial Number</p>
                    <p className="text-sm text-[#16191f]">{asset.serial_number}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Monitor className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">MAC ID</p>
                    <p className="text-sm text-[#16191f]">{asset.mac_id}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Package className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Model</p>
                    <p className="text-sm text-[#16191f]">{asset.model}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Purchase Date</p>
                    <p className="text-sm text-[#16191f]">
                      {asset.purchase_date ? new Date(asset.purchase_date).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'long', day: 'numeric'
                      }) : '-'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Warranty Expiry</p>
                    <p className="text-sm text-[#16191f]">
                      {asset.warranty_expiry_date ? new Date(asset.warranty_expiry_date).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'long', day: 'numeric'
                      }) : '-'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Current Assignment */}
          <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
            <div className="border-b border-[#d5d5d5] px-4 py-3">
              <h2 className="text-sm font-bold text-[#16191f]">Current Assignment</h2>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <User className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Assignee Name</p>
                    <p className="text-sm text-[#16191f]">{asset.current_assignee_name || '-'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#0073bb] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Assignee Email</p>
                    <p className="text-sm text-[#0073bb] break-all">{asset.current_assignee_email || '-'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Assignment Date</p>
                    <p className="text-sm text-[#16191f]">
                      {asset.current_assignment_date ? new Date(asset.current_assignment_date).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'long', day: 'numeric'
                      }) : '-'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Previous Assignment */}
          <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
            <div className="border-b border-[#d5d5d5] px-4 py-3">
              <h2 className="text-sm font-bold text-[#16191f]">Previous Assignment</h2>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <User className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Assignee Name</p>
                    <p className="text-sm text-[#16191f]">{asset.previous_assignee_name || '-'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Assignee Email</p>
                    <p className="text-sm text-[#16191f] break-all">{asset.previous_assignee_email || '-'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#888] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Assignment Date</p>
                    <p className="text-sm text-[#16191f]">
                      {asset.previous_assignment_date ? new Date(asset.previous_assignment_date).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'long', day: 'numeric'
                      }) : '-'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          {asset.additional_information && (
            <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
              <div className="border-b border-[#d5d5d5] px-4 py-3">
                <h2 className="text-sm font-bold text-[#16191f]">Additional Information</h2>
              </div>
              <div className="p-4">
                <p className="text-sm text-[#545b64] whitespace-pre-wrap leading-relaxed">{asset.additional_information}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Timeline */}
        <div className="space-y-5">
          <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
            <div className="border-b border-[#d5d5d5] px-4 py-3">
              <h2 className="text-sm font-bold text-[#16191f]">Timeline</h2>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Created On</p>
                <p className="text-sm text-[#16191f]">
                  {asset.created_at ? new Date(asset.created_at).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'long', day: 'numeric'
                  }) : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold text-[#545b64] uppercase tracking-wide mb-0.5">Last Updated</p>
                <p className="text-sm text-[#16191f]">
                  {asset.updated_at ? new Date(asset.updated_at).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'long', day: 'numeric'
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

export default InventoryDetail;