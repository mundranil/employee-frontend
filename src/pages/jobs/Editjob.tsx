// import { memo, useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { ArrowLeft, Save, Loader, AlertCircle } from 'lucide-react';

// const API_BASE_URL = 'http://localhost:8000/api';

// interface JobFormData {
//   title: string;
//   department: string;
//   location: string;
//   experience_required: string;
//   description: string;
//   requirements: string;
//   status: string;
// }

// const EditJob = memo(() => {
//   const navigate = useNavigate();
//   const { id } = useParams<{ id: string }>();
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState<string | null>(null);
  
//   const [formData, setFormData] = useState<JobFormData>({
//     title: '',
//     department: '',
//     location: '',
//     experience_required: '',
//     description: '',
//     requirements: '',
//     status: 'open',
//   });

//   const [errors, setErrors] = useState<Partial<JobFormData>>({});

//   const departments = [
//     'Engineering',
//     'Product',
//     'Design',
//     'Marketing',
//     'Sales',
//     'Operations',
//     'HR',
//     'Finance',
//     'Analytics',
//     'Customer Support',
//   ];

//   useEffect(() => {
//     if (id) {
//       fetchJob();
//     }
//   }, [id]);

//   const fetchJob = async () => {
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
//       setFormData({
//         title: data.title,
//         department: data.department,
//         location: data.location,
//         experience_required: data.experience_required,
//         description: data.description,
//         requirements: data.requirements,
//         status: data.status,
//       });
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'An error occurred');
//       console.error('Error fetching job:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     // Clear error for this field
//     if (errors[name as keyof JobFormData]) {
//       setErrors(prev => ({ ...prev, [name]: undefined }));
//     }
//   };

//   const validateForm = (): boolean => {
//     const newErrors: Partial<JobFormData> = {};

//     if (!formData.title.trim()) newErrors.title = 'Job title is required';
//     if (!formData.department.trim()) newErrors.department = 'Department is required';
//     if (!formData.location.trim()) newErrors.location = 'Location is required';
//     if (!formData.experience_required.trim()) newErrors.experience_required = 'Experience is required';
//     if (!formData.description.trim()) newErrors.description = 'Description is required';
//     if (!formData.requirements.trim()) newErrors.requirements = 'Requirements are required';

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
    
//     if (!validateForm()) {
//       return;
//     }

//     try {
//       setSaving(true);
//       setError(null);

//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
//         method: 'PUT',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.detail || 'Failed to update job');
//       }

//       // Navigate back to job detail page
//       navigate(`/jobs/${id}`);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'An error occurred');
//       console.error('Error updating job:', err);
//     } finally {
//       setSaving(false);
//     }
//   };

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

//   return (
//     <div className="space-y-5">
//       {/* Header */}
//       <div className="flex items-center gap-4">
//         <button
//           onClick={() => navigate(`/jobs/${id}`)}
//           className="p-2 hover:bg-gray-100 transition-colors"
//         >
//           <ArrowLeft className="h-5 w-5 text-gray-600" />
//         </button>
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Edit Job</h1>
//           <p className="text-sm text-gray-600 mt-1">Update job information and requirements</p>
//         </div>
//       </div>

//       {/* Error Alert */}
//       {error && (
//         <div className="bg-red-50 border border-red-200 p-4">
//           <div className="flex items-center gap-3">
//             <AlertCircle className="h-5 w-5 text-red-600" />
//             <div>
//               <h3 className="text-sm font-semibold text-red-900">Error Updating Job</h3>
//               <p className="text-sm text-red-700 mt-1">{error}</p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Form */}
//       <form onSubmit={handleSubmit} className="space-y-5">
//         {/* Basic Information */}
//         <div className="bg-white border border-gray-200 p-5">
//           <h2 className="text-base font-semibold text-gray-900 mb-4">Basic Information</h2>
          
//           <div className="space-y-4">
//             {/* Job Title */}
//             <div>
//               <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
//                 Job Title <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 id="title"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleChange}
//                 className={`w-full px-4 py-2 border ${errors.title ? 'border-red-500' : 'border-gray-300'} text-sm focus:outline-none focus:ring-2 focus:ring-green-500`}
//                 placeholder="e.g. Senior Full Stack Developer"
//               />
//               {errors.title && <p className="text-xs text-red-600 mt-1">{errors.title}</p>}
//             </div>

//             {/* Department and Location */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
//                   Department <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   id="department"
//                   name="department"
//                   value={formData.department}
//                   onChange={handleChange}
//                   className={`w-full px-4 py-2 border ${errors.department ? 'border-red-500' : 'border-gray-300'} text-sm focus:outline-none focus:ring-2 focus:ring-green-500`}
//                 >
//                   <option value="">Select Department</option>
//                   {departments.map((dept) => (
//                     <option key={dept} value={dept}>{dept}</option>
//                   ))}
//                 </select>
//                 {errors.department && <p className="text-xs text-red-600 mt-1">{errors.department}</p>}
//               </div>

//               <div>
//                 <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
//                   Location <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   id="location"
//                   name="location"
//                   value={formData.location}
//                   onChange={handleChange}
//                   className={`w-full px-4 py-2 border ${errors.location ? 'border-red-500' : 'border-gray-300'} text-sm focus:outline-none focus:ring-2 focus:ring-green-500`}
//                   placeholder="e.g. Bangalore, India"
//                 />
//                 {errors.location && <p className="text-xs text-red-600 mt-1">{errors.location}</p>}
//               </div>
//             </div>

//             {/* Experience and Status */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label htmlFor="experience_required" className="block text-sm font-medium text-gray-700 mb-2">
//                   Experience Required <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   id="experience_required"
//                   name="experience_required"
//                   value={formData.experience_required}
//                   onChange={handleChange}
//                   className={`w-full px-4 py-2 border ${errors.experience_required ? 'border-red-500' : 'border-gray-300'} text-sm focus:outline-none focus:ring-2 focus:ring-green-500`}
//                   placeholder="e.g. 3-5 years"
//                 />
//                 {errors.experience_required && <p className="text-xs text-red-600 mt-1">{errors.experience_required}</p>}
//               </div>

//               <div>
//                 <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
//                   Status <span className="text-red-500">*</span>
//                 </label>
//                 <select
//                   id="status"
//                   name="status"
//                   value={formData.status}
//                   onChange={handleChange}
//                   className="w-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
//                 >
//                   <option value="open">Open</option>
//                   <option value="closed">Closed</option>
//                   <option value="on_hold">On Hold</option>
//                 </select>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Job Description */}
//         <div className="bg-white border border-gray-200 p-5">
//           <h2 className="text-base font-semibold text-gray-900 mb-4">Job Description</h2>
          
//           <div>
//             <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
//               Description <span className="text-red-500">*</span>
//             </label>
//             <textarea
//               id="description"
//               name="description"
//               value={formData.description}
//               onChange={handleChange}
//               rows={6}
//               className={`w-full px-4 py-2 border ${errors.description ? 'border-red-500' : 'border-gray-300'} text-sm focus:outline-none focus:ring-2 focus:ring-green-500`}
//               placeholder="Provide a detailed description of the role, responsibilities, and what the ideal candidate will do..."
//             />
//             {errors.description && <p className="text-xs text-red-600 mt-1">{errors.description}</p>}
//           </div>
//         </div>

//         {/* Requirements */}
//         <div className="bg-white border border-gray-200 p-5">
//           <h2 className="text-base font-semibold text-gray-900 mb-4">Requirements</h2>
          
//           <div>
//             <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 mb-2">
//               Requirements <span className="text-red-500">*</span>
//             </label>
//             <textarea
//               id="requirements"
//               name="requirements"
//               value={formData.requirements}
//               onChange={handleChange}
//               rows={6}
//               className={`w-full px-4 py-2 border ${errors.requirements ? 'border-red-500' : 'border-gray-300'} text-sm focus:outline-none focus:ring-2 focus:ring-green-500`}
//               placeholder="List the required skills, qualifications, and experience needed for this role..."
//             />
//             {errors.requirements && <p className="text-xs text-red-600 mt-1">{errors.requirements}</p>}
//           </div>
//         </div>

//         {/* Actions */}
//         <div className="flex items-center justify-end gap-3">
//           <button
//             type="button"
//             onClick={() => navigate(`/jobs/${id}`)}
//             className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
//             disabled={saving}
//           >
//             Cancel
//           </button>
//           <button
//             type="submit"
//             disabled={saving}
//             className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//             style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//             onMouseEnter={(e) => !saving && (e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)')}
//             onMouseLeave={(e) => !saving && (e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)')}
//           >
//             {saving ? (
//               <>
//                 <Loader className="h-4 w-4 animate-spin" />
//                 Saving...
//               </>
//             ) : (
//               <>
//                 <Save className="h-4 w-4" />
//                 Save Changes
//               </>
//             )}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// });

// EditJob.displayName = 'EditJob';

// export default EditJob;

import { memo, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2, AlertCircle, Upload, X, FileText } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8000/api';

interface JobFormData {
  title: string;
  department: string;
  experience_required: string;
  status: string;
  employment_type: string;
  recruitment_type: string;
}

const EditJob = memo(() => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<JobFormData>({
    title: '',
    department: '',
    experience_required: '',
    status: 'open',
    employment_type: 'full_time',
    recruitment_type: 'normal',
  });

  const [errors, setErrors] = useState<Partial<JobFormData & { jdFile: string }>>({});
  const [jdFile, setJdFile] = useState<File | null>(null);
  const [existingFile, setExistingFile] = useState<string | null>(null);

  const departments = [
    'Engineering',
    'Product',
    'Design',
    'Marketing',
    'Sales',
    'Operations',
    'HR',
    'Finance',
    'Analytics',
    'Customer Support',
  ];

  const experienceOptions = [
    '0-1 Years',
    '1-3 Years',
    '3-5 Years',
    '5-7 Years',
    '7-10 Years',
    '10+ Years',
  ];

  const recruitmentTypes = [
    { value: 'urgent', label: 'Urgent' },
    { value: 'high_priority', label: 'High Priority' },
    { value: 'normal', label: 'Normal' },
    { value: 'low_priority', label: 'Low Priority' },
  ];

  useEffect(() => {
    if (id) fetchJob();
  }, [id]);

  const fetchJob = async () => {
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
      setFormData({
        title: data.title || data.job_title || '',
        department: data.department || '',
        experience_required: data.experience_required || data.experience_range || '',
        status: data.status || 'open',
        employment_type: data.employment_type || 'full_time',
        recruitment_type: data.recruitment_type || 'normal',
      });
      if (data.job_description_file) {
        setExistingFile(data.job_description_file);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof JobFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
      ];
      
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, jdFile: 'Please upload a PDF or Word document' }));
        setJdFile(null);
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, jdFile: 'File size must be less than 10MB' }));
        setJdFile(null);
        return;
      }
      
      setJdFile(file);
      setExistingFile(null);
      setErrors(prev => ({ ...prev, jdFile: undefined }));
    }
  };

  const removeFile = () => {
    setJdFile(null);
    setExistingFile(null);
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<JobFormData & { jdFile: string }> = {};

    if (!formData.title.trim()) newErrors.title = 'Job title is required';
    if (!formData.department.trim()) newErrors.department = 'Department is required';
    if (!formData.experience_required.trim()) newErrors.experience_required = 'Experience is required';
    if (!jdFile && !existingFile) newErrors.jdFile = 'Job description file is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      setSaving(true);
      setError(null);

      const token = localStorage.getItem('token');
      
      const submitData = new FormData();
      submitData.append('job_title', formData.title);
      submitData.append('department', formData.department);
      submitData.append('experience_range', formData.experience_required);
      submitData.append('status', formData.status);
      submitData.append('employment_type', formData.employment_type);
      submitData.append('recruitment_type', formData.recruitment_type);
      
      if (jdFile) {
        submitData.append('job_description_file', jdFile);
      }

      const response = await fetch(`${API_BASE_URL}/jobs/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: submitData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to update job');
      }

      navigate(`/jobs/${id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(`/jobs/${id}`)} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-bold text-[#16191f]">Edit Job</h1>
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

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => navigate(`/jobs/${id}`)} className="text-[rgb(0,128,77)] hover:text-[rgb(0,110,65)] cursor-pointer">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-[#16191f]">Edit Job</h1>
          <p className="text-xs text-[#545b64] mt-0.5">Update job information</p>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-[#fef2f2] border border-[#f5c6cb] rounded-[5px] p-4 mb-5">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-[#c0392b]" />
            <p className="text-sm text-[#c0392b]">{error}</p>
          </div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] mb-5">
          <div className="border-b border-[#d5d5d5] px-4 py-3">
            <h2 className="text-sm font-bold text-[#16191f]">Job Details</h2>
          </div>
          <div className="p-4 space-y-4">
            {/* Row 1: Job Title, Department */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">
                  Job Title <span className="text-[#c0392b]">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Senior Full Stack Developer"
                  className={`w-full h-8 px-3 text-sm border ${errors.title ? 'border-[#c0392b]' : 'border-[#aab7b8]'} rounded-[5px] focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none`}
                />
                {errors.title && <p className="text-[10px] text-[#c0392b] mt-1">{errors.title}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">
                  Department <span className="text-[#c0392b]">*</span>
                </label>
                <select
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className={`w-full h-8 px-3 text-sm border ${errors.department ? 'border-[#c0392b]' : 'border-[#aab7b8]'} rounded-[5px] bg-white focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none cursor-pointer`}
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                {errors.department && <p className="text-[10px] text-[#c0392b] mt-1">{errors.department}</p>}
              </div>
            </div>

            {/* Row 2: Experience Range, Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">
                  Experience Range <span className="text-[#c0392b]">*</span>
                </label>
                <select
                  name="experience_required"
                  value={formData.experience_required}
                  onChange={handleChange}
                  className={`w-full h-8 px-3 text-sm border ${errors.experience_required ? 'border-[#c0392b]' : 'border-[#aab7b8]'} rounded-[5px] bg-white focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none cursor-pointer`}
                >
                  <option value="">Select Experience</option>
                  {experienceOptions.map((exp) => (
                    <option key={exp} value={exp}>{exp}</option>
                  ))}
                </select>
                {errors.experience_required && <p className="text-[10px] text-[#c0392b] mt-1">{errors.experience_required}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">
                  Status <span className="text-[#c0392b]">*</span>
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full h-8 px-3 text-sm border border-[#aab7b8] rounded-[5px] bg-white focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none cursor-pointer"
                >
                  <option value="open">Open</option>
                  <option value="on_hold">Hold</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>

            {/* Row 3: Employment Type, Recruitment Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">
                  Employment Type <span className="text-[#c0392b]">*</span>
                </label>
                <select
                  name="employment_type"
                  value={formData.employment_type}
                  onChange={handleChange}
                  className="w-full h-8 px-3 text-sm border border-[#aab7b8] rounded-[5px] bg-white focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none cursor-pointer"
                >
                  <option value="full_time">Full Time</option>
                  <option value="contract">Contract</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">
                  Recruitment Type <span className="text-[#c0392b]">*</span>
                </label>
                <select
                  name="recruitment_type"
                  value={formData.recruitment_type}
                  onChange={handleChange}
                  className="w-full h-8 px-3 text-sm border border-[#aab7b8] rounded-[5px] bg-white focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none cursor-pointer"
                >
                  {recruitmentTypes.map((type) => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 4: Upload JD File (Mandatory) */}
            <div>
              <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">
                Job Description File <span className="text-[#c0392b]">*</span>
              </label>
              
              {jdFile ? (
                <div className="flex items-center justify-between p-3 bg-[#d5f5e3] border border-[rgb(0,128,77)] rounded-[5px]">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-[rgb(0,128,77)]" />
                    <div>
                      <p className="text-sm font-medium text-[#16191f]">{jdFile.name}</p>
                      <p className="text-xs text-[#545b64]">{(jdFile.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="p-1.5 text-[#545b64] hover:text-[#c0392b] hover:bg-[#fef2f2] rounded-[5px] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : existingFile ? (
                <div className="flex items-center justify-between p-3 bg-[#e7f3ff] border border-[#0073bb] rounded-[5px]">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-[#0073bb]" />
                    <div>
                      <p className="text-sm font-medium text-[#16191f]">{existingFile.split('/').pop()}</p>
                      <p className="text-xs text-[#545b64]">Existing file</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={removeFile}
                    className="p-1.5 text-[#545b64] hover:text-[#c0392b] hover:bg-[#fef2f2] rounded-[5px] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label className={`flex flex-col items-center justify-center h-24 border-2 border-dashed ${errors.jdFile ? 'border-[#c0392b]' : 'border-[#aab7b8]'} rounded-[5px] cursor-pointer hover:border-[#0073bb] hover:bg-[#f2f8fd] transition-colors`}>
                  <Upload className="h-6 w-6 text-[#0073bb] mb-1" />
                  <span className="text-sm text-[#0073bb] font-medium">Attach file</span>
                  <span className="text-xs text-[#687078] mt-0.5">PDF or Word, max 10MB</span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
              )}
              {errors.jdFile && <p className="text-[10px] text-[#c0392b] mt-1">{errors.jdFile}</p>}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(`/jobs/${id}`)}
            className="px-4 py-2 text-sm font-medium text-[#16191f] bg-white border border-[#545b64] rounded-[5px] hover:bg-[#fafafa] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 text-sm font-medium text-white bg-[rgb(0,128,77)] hover:bg-[rgb(0,110,65)] rounded-[5px] transition-colors cursor-pointer disabled:opacity-50 flex items-center gap-2"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
});

export default EditJob;