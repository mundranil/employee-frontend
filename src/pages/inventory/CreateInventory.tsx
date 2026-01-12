// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { ArrowLeft, Save, X, CheckCircle } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';

// const API_BASE_URL = 'http://localhost:8000/api';

// const CreateInventory = () => {
//   const navigate = useNavigate();
//   const { user } = useAuthStore();

//   const [formData, setFormData] = useState({
//     serial_number: '',
//     category: '',
//     model: '',
//     purchase_date: '',
//     warranty_expiry: '',
//     status: 'available',
//     assigned_to: '',
//     assigned_to_name: '',
//     notes: '',
//   });

//   const [loading, setLoading] = useState(false);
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

//     setLoading(true);

//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/assets`, {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData),
//       });

//       if (response.ok) {
//         setSuccess(true);
//         setTimeout(() => {
//           navigate('/inventory');
//         }, 1500);
//       } else {
//         const errorData = await response.json();
//         setError(errorData.detail || 'Failed to create asset');
//       }
//     } catch (err) {
//       setError('An error occurred while creating the asset');
//       console.error('Error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="space-y-5">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div className="flex items-center gap-4">
//           <button
//             onClick={() => navigate('/inventory')}
//             className="p-2 hover:bg-gray-100 transition-colors"
//           >
//             <ArrowLeft className="h-5 w-5 text-gray-600" />
//           </button>
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Add New Asset</h1>
//             <p className="text-sm text-gray-600 mt-1">Add equipment to inventory</p>
//           </div>
//         </div>
//       </div>

//       {/* Success Message */}
//       {success && (
//         <div className="bg-green-50 border border-green-200 p-4 flex items-center gap-3">
//           <CheckCircle className="h-5 w-5 text-green-600" />
//           <p className="text-green-800 font-medium">Asset created successfully! Redirecting...</p>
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
//               onClick={() => navigate('/inventory')}
//               className="px-6 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={loading}
//               className="flex items-center gap-2 px-6 py-2 text-sm font-medium text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
//               style={{ backgroundColor: loading ? '#9ca3af' : 'rgb(0, 163, 97)' }}
//               onMouseEnter={(e) => !loading && (e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)')}
//               onMouseLeave={(e) => !loading && (e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)')}
//             >
//               <Save className="h-4 w-4" />
//               {loading ? 'Creating...' : 'Create Asset'}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CreateInventory;

import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, AlertCircle, ChevronDown, X, CheckCircle, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const API_BASE_URL = 'http://localhost:8000/api';

const categories = ['Laptop', 'Monitor', 'Mouse', 'Charger', 'Cable', 'Others'];
const statuses = ['In Use', 'InHouse', 'Transit', 'Repair', 'Damage'];

const CreateInventory = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [formData, setFormData] = useState({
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

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.serial_number.trim()) newErrors.serial_number = 'Serial number is required';
    if (!formData.mac_id.trim()) newErrors.mac_id = 'MAC ID is required';
    if (!formData.model.trim()) newErrors.model = 'Model is required';
    if (!formData.purchase_date) newErrors.purchase_date = 'Purchase date is required';
    if (!formData.warranty_expiry_date) newErrors.warranty_expiry_date = 'Warranty expiry date is required';
    if (!formData.status) newErrors.status = 'Status is required';
    if (!formData.current_assignee_name.trim()) newErrors.current_assignee_name = 'Current assignee name is required';
    if (!formData.current_assignee_email.trim()) newErrors.current_assignee_email = 'Current assignee email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.current_assignee_email)) newErrors.current_assignee_email = 'Invalid email address';
    if (!formData.current_assignment_date) newErrors.current_assignment_date = 'Current assignment date is required';
    if (!formData.previous_assignee_name.trim()) newErrors.previous_assignee_name = 'Previous assignee name is required';
    if (!formData.previous_assignee_email.trim()) newErrors.previous_assignee_email = 'Previous assignee email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.previous_assignee_email)) newErrors.previous_assignee_email = 'Invalid email address';
    if (!formData.previous_assignment_date) newErrors.previous_assignment_date = 'Previous assignment date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/assets`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => navigate('/inventory'), 1500);
      } else {
        const errorData = await response.json();
        setErrors({ submit: errorData.detail || 'Failed to create inventory item' });
      }
    } catch (err) {
      setErrors({ submit: 'An error occurred while creating the inventory item' });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-3 py-2.5 text-sm bg-white border border-[#d5d9d9] rounded focus:border-[#0073bb] focus:ring-1 focus:ring-[#0073bb] focus:outline-none placeholder-[#687078]";
  const selectClass = "w-full px-3 py-2.5 text-sm bg-white border border-[#d5d9d9] rounded focus:border-[#0073bb] focus:ring-1 focus:ring-[#0073bb] focus:outline-none cursor-pointer appearance-none";
  const errorInputClass = "border-[#d13212]";

  return (
    <div className="pb-8">
      {success && (
        <div className="bg-[#d5f5e3] border border-[#27ae60] rounded p-4 flex items-center gap-3 mb-6">
          <CheckCircle className="h-5 w-5 text-[#27ae60] shrink-0" />
          <p className="text-[#1e8449] font-medium text-sm">Inventory item created successfully! Redirecting...</p>
        </div>
      )}

      <div className="bg-[#f2f8fd] border border-[#0073bb] rounded p-4 mb-6 flex gap-3 items-start">
        <AlertCircle className="w-5 h-5 text-[#0073bb] shrink-0 mt-0.5" />
        <div>
          <h4 className="text-[#0073bb] font-bold text-sm mb-1">Inventory Guidelines</h4>
          <p className="text-sm text-[#16191f]">
            If the field is mandatory and not applicable for this asset then keep it as <strong>NA</strong>. For date fields where you're not sure, keep it as <strong>current date</strong>.
          </p>
        </div>
      </div>

      <form id="inventory-form" onSubmit={handleSubmit}>
        {/* Asset Information Card */}
        <div className="bg-white border border-[#d5d9d9] rounded mb-5">
          <div className="border-b border-[#d5d9d9] px-6 py-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#16191f]">Asset Information</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/inventory')}
              className="text-[rgb(0,128,77)] text-sm font-medium hover:text-[rgb(0,110,65)] cursor-pointer flex items-center gap-1 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Inventory List
            </button>
          </div>

          <div className="p-6">
            {errors.submit && (
              <div className="mb-6 p-4 bg-[#fef2f2] border border-[#f5c6cb] rounded flex items-start gap-3">
                <X className="h-5 w-5 text-[#d13212] shrink-0 mt-0.5" />
                <p className="text-sm text-[#d13212]">{errors.submit}</p>
              </div>
            )}

            {/* Row 1: Category, Serial Number, MAC ID */}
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
                  placeholder="SN123456789"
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
                  placeholder="00:1B:44:11:3A:B7"
                />
                {errors.mac_id && <p className="text-[#d13212] text-xs mt-1">{errors.mac_id}</p>}
              </div>
            </div>

            {/* Row 2: Model, Purchase Date, Warranty Expiry Date */}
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
                  placeholder="Dell Latitude 5420"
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

            {/* Row 3: Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 mb-5">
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

        {/* Current Assignment Card */}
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
                  placeholder="John Doe"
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
                  placeholder="john.doe@company.com"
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

        {/* Previous Assignment Card */}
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
                  placeholder="Jane Smith or NA"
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
                  placeholder="jane.smith@company.com or NA"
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

        {/* Additional Information Card */}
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
                placeholder="Any additional information about this asset..."
              />
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/inventory')}
            className="px-4 py-2 text-sm font-medium text-[#16191f] bg-white border border-[#545b64] rounded hover:bg-[#fafafa] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-[rgb(0,128,77)] hover:bg-[rgb(0,110,65)] rounded transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-2"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Creating...' : 'Create Asset'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateInventory;