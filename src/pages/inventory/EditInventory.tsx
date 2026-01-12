// import { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { ArrowLeft, Save, X, Loader, CheckCircle } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';

// const API_BASE_URL = 'http://localhost:8000/api';

// const EditInventory = () => {
//   const navigate = useNavigate();
//   const { id } = useParams<{ id: string }>();
//   const { user } = useAuthStore();

//   const [formData, setFormData] = useState({
//     serial_number: '',
//     category: '',
//     model: '',
//     purchase_date: '',
//     warranty_expiry: '',
//     status: '',
//     assigned_to: '',
//     assigned_to_name: '',
//     notes: '',
//   });

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState(false);

//   const categories = [
//     'Laptop',
//     'Monitor',
//     'Keyboard',
//     'Mouse',
//     'Headset',
//     'Phone',
//     'Charger',
//     'Dock',
//     'Cable',
//     'Other'
//   ];

//   const statuses = [
//     { value: 'available', label: 'Available' },
//     { value: 'assigned', label: 'Assigned' },
//     { value: 'in_repair', label: 'In Repair' },
//     { value: 'retired', label: 'Retired' },
//   ];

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
//         setFormData({
//           serial_number: data.serial_number || '',
//           category: data.category || '',
//           model: data.model || '',
//           purchase_date: data.purchase_date ? data.purchase_date.split('T')[0] : '',
//           warranty_expiry: data.warranty_expiry ? data.warranty_expiry.split('T')[0] : '',
//           status: data.status || 'available',
//           assigned_to: data.assigned_to || '',
//           assigned_to_name: data.assigned_to_name || '',
//           notes: data.notes || '',
//         });
//         setError('');
//       } else {
//         setError('Failed to load asset details');
//       }
//     } catch (err) {
//       console.error('Error fetching asset:', err);
//       setError('Network error. Please check if the backend is running.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     setError('');
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');
//     setSuccess(false);

//     // Validation
//     if (!formData.category) {
//       setError('Category is required');
//       return;
//     }
//     if (!formData.serial_number.trim()) {
//       setError('Serial number is required');
//       return;
//     }

//     setSaving(true);

//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
//         method: 'PUT',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData),
//       });

//       if (response.ok) {
//         setSuccess(true);
//         setTimeout(() => {
//           navigate(`/inventory/${id}`);
//         }, 1500);
//       } else {
//         const errorData = await response.json();
//         setError(errorData.detail || 'Failed to update asset');
//       }
//     } catch (err) {
//       setError('An error occurred while updating the asset');
//       console.error('Error:', err);
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="space-y-5">
//         <div className="flex items-center gap-4">
//           <button onClick={() => navigate(`/inventory/${id}`)} className="p-2 hover:bg-gray-100 transition-colors">
//             <ArrowLeft className="h-5 w-5 text-gray-600" />
//           </button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Edit Asset</h1>
//           </div>
//         </div>
//         <div className="flex items-center justify-center py-12">
//           <Loader className="h-8 w-8 animate-spin" style={{ color: 'rgb(0, 163, 97)' }} />
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-5">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-4">
//           <button
//             onClick={() => navigate(`/inventory/${id}`)}
//             className="p-2 hover:bg-gray-100 transition-colors"
//           >
//             <ArrowLeft className="h-5 w-5 text-gray-600" />
//           </button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Edit Asset</h1>
//             <p className="text-sm text-gray-600 mt-1">Update asset information</p>
//           </div>
//         </div>
//       </div>

//       {/* Success Message */}
//       {success && (
//         <div className="bg-green-50 border border-green-200 p-4 flex items-center gap-3">
//           <CheckCircle className="h-5 w-5 text-green-600" />
//           <p className="text-green-800 font-medium">Asset updated successfully! Redirecting...</p>
//         </div>
//       )}

//       {/* Form */}
//       <div className="bg-white border border-gray-200 p-5">
//         <form onSubmit={handleSubmit} className="space-y-5">
//           {error && (
//             <div className="p-4 bg-red-50 border border-red-200 flex items-start gap-3">
//               <X className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
//               <p className="text-sm text-red-600">{error}</p>
//             </div>
//           )}

//           {/* Asset Information */}
//           <div>
//             <h2 className="text-base font-semibold text-gray-900 mb-4">Asset Information</h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Category <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   name="category"
//                   value={formData.category}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-white"
//                   required
//                 >
//                   <option value="">Select category</option>
//                   {categories.map(cat => (
//                     <option key={cat} value={cat}>{cat}</option>
//                   ))}
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Serial Number <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="serial_number"
//                   value={formData.serial_number}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
//                   placeholder="Enter serial number"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Model
//                 </label>
//                 <input
//                   type="text"
//                   name="model"
//                   value={formData.model}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
//                   placeholder="Enter model"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Purchase Date
//                 </label>
//                 <input
//                   type="date"
//                   name="purchase_date"
//                   value={formData.purchase_date}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Warranty Expiry
//                 </label>
//                 <input
//                   type="date"
//                   name="warranty_expiry"
//                   value={formData.warranty_expiry}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Status <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   name="status"
//                   value={formData.status}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-white"
//                   required
//                 >
//                   {statuses.map(status => (
//                     <option key={status.value} value={status.value}>{status.label}</option>
//                   ))}
//                 </select>
//               </div>
//             </div>
//           </div>

//           {/* Assignment Information */}
//           <div>
//             <h2 className="text-base font-semibold text-gray-900 mb-4">Assignment Information</h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Assigned To (User ID)
//                 </label>
//                 <input
//                   type="text"
//                   name="assigned_to"
//                   value={formData.assigned_to}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
//                   placeholder="Enter user ID"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Assigned To (Name)
//                 </label>
//                 <input
//                   type="text"
//                   name="assigned_to_name"
//                   value={formData.assigned_to_name}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
//                   placeholder="Enter assignee name"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Notes */}
//           <div>
//             <h2 className="text-base font-semibold text-gray-900 mb-4">Additional Information</h2>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Notes
//               </label>
//               <textarea
//                 name="notes"
//                 value={formData.notes}
//                 onChange={handleChange}
//                 rows={3}
//                 className="w-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none"
//                 placeholder="Add any additional information about this asset"
//               />
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
//             <button
//               type="button"
//               onClick={() => navigate(`/inventory/${id}`)}
//               className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={saving}
//               className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//               style={{ backgroundColor: saving ? '#9ca3af' : 'rgb(0, 163, 97)' }}
//               onMouseEnter={(e) => !saving && (e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)')}
//               onMouseLeave={(e) => !saving && (e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)')}
//             >
//               <Save className="h-4 w-4" />
//               {saving ? 'Saving...' : 'Save Changes'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default EditInventory;
import { memo, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Loader2, AlertCircle, ChevronDown, X } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000/api';

const categories = ['Laptop', 'Monitor', 'Mouse', 'Charger', 'Cable', 'Others'];
const statuses = ['In Use', 'InHouse', 'Transit', 'Repair', 'Damage'];

interface InventoryFormData {
  category: string;
  serial_number: string;
  mac_id: string;
  model: string;
  purchase_date: string;
  warranty_expiry_date: string;
  status: string;
  current_assignee_name: string;
  current_assignee_email: string;
  current_assignment_date: string;
  previous_assignee_name: string;
  previous_assignee_email: string;
  previous_assignment_date: string;
  additional_information: string;
}

const EditInventory = memo(() => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<InventoryFormData>({
    category: '',
    serial_number: '',
    mac_id: '',
    model: '',
    purchase_date: '',
    warranty_expiry_date: '',
    status: '',
    current_assignee_name: '',
    current_assignee_email: '',
    current_assignment_date: '',
    previous_assignee_name: '',
    previous_assignee_email: '',
    previous_assignment_date: '',
    additional_information: '',
  });

  const [errors, setErrors] = useState<Partial<InventoryFormData>>({});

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
        setFormData({
          category: data.category || '',
          serial_number: data.serial_number || '',
          mac_id: data.mac_id || '',
          model: data.model || '',
          purchase_date: data.purchase_date || '',
          warranty_expiry_date: data.warranty_expiry_date || '',
          status: data.status || '',
          current_assignee_name: data.current_assignee_name || '',
          current_assignee_email: data.current_assignee_email || '',
          current_assignment_date: data.current_assignment_date || '',
          previous_assignee_name: data.previous_assignee_name || '',
          previous_assignee_email: data.previous_assignee_email || '',
          previous_assignment_date: data.previous_assignment_date || '',
          additional_information: data.additional_information || '',
        });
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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof InventoryFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<InventoryFormData> = {};

    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.serial_number.trim()) newErrors.serial_number = 'Serial number is required';
    if (!formData.mac_id.trim()) newErrors.mac_id = 'MAC ID is required';
    if (!formData.model.trim()) newErrors.model = 'Model is required';
    if (!formData.purchase_date) newErrors.purchase_date = 'Purchase date is required';
    if (!formData.warranty_expiry_date) newErrors.warranty_expiry_date = 'Warranty expiry date is required';
    if (!formData.status) newErrors.status = 'Status is required';
    if (!formData.current_assignee_name.trim()) newErrors.current_assignee_name = 'Current assignee name is required';
    if (!formData.current_assignee_email.trim()) newErrors.current_assignee_email = 'Current assignee email is required';
    if (!formData.current_assignment_date) newErrors.current_assignment_date = 'Current assignment date is required';
    if (!formData.previous_assignee_name.trim()) newErrors.previous_assignee_name = 'Previous assignee name is required';
    if (!formData.previous_assignee_email.trim()) newErrors.previous_assignee_email = 'Previous assignee email is required';
    if (!formData.previous_assignment_date) newErrors.previous_assignment_date = 'Previous assignment date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
        method: 'PUT',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        navigate(`/inventory/${id}`);
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'Failed to update asset');
      }
    } catch (err) {
      setError('An error occurred while updating the asset');
      console.error('Error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full px-3 py-2.5 text-sm bg-white border border-[#d5d9d9] rounded focus:border-[#0073bb] focus:ring-1 focus:ring-[#0073bb] focus:outline-none placeholder-[#687078]";
  const selectClass = "w-full px-3 py-2.5 text-sm bg-white border border-[#d5d9d9] rounded focus:border-[#0073bb] focus:ring-1 focus:ring-[#0073bb] focus:outline-none cursor-pointer appearance-none";
  const errorInputClass = "border-[#d13212]";

  if (loading) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate('/inventory')} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold text-[#16191f]">Edit Asset</h1>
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

  return (
    <div className="pb-8">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(`/inventory/${id}`)} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-[#16191f]">Edit Asset</h1>
          <p className="text-xs text-[#545b64] mt-0.5">Update asset information</p>
        </div>
      </div>

      {error && (
        <div className="bg-[#fef2f2] border border-[#f5c6cb] rounded p-4 mb-6">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-[#d13212]" />
            <div>
              <h3 className="text-sm font-semibold text-[#d13212]">Error Updating Asset</h3>
              <p className="text-sm text-[#d13212] mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        {/* Asset Information */}
        <div className="bg-white border border-[#d5d9d9] rounded mb-5">
          <div className="border-b border-[#d5d9d9] px-6 py-4">
            <h2 className="text-base font-bold text-[#16191f]">Asset Information</h2>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 mb-5">
              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Category <span className="text-[#d13212]">*</span>
                </label>
                <div className="relative">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={`${selectClass} ${errors.category ? errorInputClass : ''}`}
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#687078] pointer-events-none" />
                </div>
                {errors.category && <p className="text-[#d13212] text-xs mt-1">{errors.category}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Serial Number <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="text"
                  name="serial_number"
                  value={formData.serial_number}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.serial_number ? errorInputClass : ''}`}
                />
                {errors.serial_number && <p className="text-[#d13212] text-xs mt-1">{errors.serial_number}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  MAC ID <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="text"
                  name="mac_id"
                  value={formData.mac_id}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.mac_id ? errorInputClass : ''}`}
                />
                {errors.mac_id && <p className="text-[#d13212] text-xs mt-1">{errors.mac_id}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 mb-5">
              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Model <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="text"
                  name="model"
                  value={formData.model}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.model ? errorInputClass : ''}`}
                />
                {errors.model && <p className="text-[#d13212] text-xs mt-1">{errors.model}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Purchase Date <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="date"
                  name="purchase_date"
                  value={formData.purchase_date}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.purchase_date ? errorInputClass : ''}`}
                />
                {errors.purchase_date && <p className="text-[#d13212] text-xs mt-1">{errors.purchase_date}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Warranty Expiry Date <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="date"
                  name="warranty_expiry_date"
                  value={formData.warranty_expiry_date}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.warranty_expiry_date ? errorInputClass : ''}`}
                />
                {errors.warranty_expiry_date && <p className="text-[#d13212] text-xs mt-1">{errors.warranty_expiry_date}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Status <span className="text-[#d13212]">*</span>
                </label>
                <div className="relative">
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={`${selectClass} ${errors.status ? errorInputClass : ''}`}
                  >
                    <option value="">Select Status</option>
                    {statuses.map(status => <option key={status} value={status}>{status}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#687078] pointer-events-none" />
                </div>
                {errors.status && <p className="text-[#d13212] text-xs mt-1">{errors.status}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Current Assignment */}
        <div className="bg-white border border-[#d5d9d9] rounded mb-5">
          <div className="border-b border-[#d5d9d9] px-6 py-4">
            <h2 className="text-base font-bold text-[#16191f]">Current Assignment</h2>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Current Assignee Name <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="text"
                  name="current_assignee_name"
                  value={formData.current_assignee_name}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.current_assignee_name ? errorInputClass : ''}`}
                />
                {errors.current_assignee_name && <p className="text-[#d13212] text-xs mt-1">{errors.current_assignee_name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Current Assignee Email <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="email"
                  name="current_assignee_email"
                  value={formData.current_assignee_email}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.current_assignee_email ? errorInputClass : ''}`}
                />
                {errors.current_assignee_email && <p className="text-[#d13212] text-xs mt-1">{errors.current_assignee_email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Current Assignment Date <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="date"
                  name="current_assignment_date"
                  value={formData.current_assignment_date}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.current_assignment_date ? errorInputClass : ''}`}
                />
                {errors.current_assignment_date && <p className="text-[#d13212] text-xs mt-1">{errors.current_assignment_date}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Previous Assignment */}
        <div className="bg-white border border-[#d5d9d9] rounded mb-5">
          <div className="border-b border-[#d5d9d9] px-6 py-4">
            <h2 className="text-base font-bold text-[#16191f]">Previous Assignment</h2>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Previous Assignee Name <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="text"
                  name="previous_assignee_name"
                  value={formData.previous_assignee_name}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.previous_assignee_name ? errorInputClass : ''}`}
                />
                {errors.previous_assignee_name && <p className="text-[#d13212] text-xs mt-1">{errors.previous_assignee_name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Previous Assignee Email <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="text"
                  name="previous_assignee_email"
                  value={formData.previous_assignee_email}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.previous_assignee_email ? errorInputClass : ''}`}
                />
                {errors.previous_assignee_email && <p className="text-[#d13212] text-xs mt-1">{errors.previous_assignee_email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Previous Assignment Date <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="date"
                  name="previous_assignment_date"
                  value={formData.previous_assignment_date}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.previous_assignment_date ? errorInputClass : ''}`}
                />
                {errors.previous_assignment_date && <p className="text-[#d13212] text-xs mt-1">{errors.previous_assignment_date}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="bg-white border border-[#d5d9d9] rounded mb-5">
          <div className="border-b border-[#d5d9d9] px-6 py-4">
            <h2 className="text-base font-bold text-[#16191f]">Additional Information</h2>
          </div>

          <div className="p-6">
            <div>
              <label className="block text-sm font-medium text-[#16191f] mb-2">Notes</label>
              <textarea
                name="additional_information"
                value={formData.additional_information}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2.5 text-sm bg-white border border-[#d5d9d9] rounded focus:border-[#0073bb] focus:ring-1 focus:ring-[#0073bb] focus:outline-none resize-none placeholder-[#687078]"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(`/inventory/${id}`)}
            className="px-4 py-2 text-sm font-medium text-[#16191f] bg-white border border-[#545b64] rounded hover:bg-[#fafafa] transition-colors cursor-pointer"
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[rgb(0,128,77)] hover:bg-[rgb(0,110,65)] rounded transition-colors cursor-pointer disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Update Asset
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
});

EditInventory.displayName = 'EditInventory';

export default EditInventory;