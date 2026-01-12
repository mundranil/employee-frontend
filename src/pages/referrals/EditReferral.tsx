import { memo, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Loader, AlertCircle, Upload, X, User } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const API_BASE_URL = 'http://localhost:8000/api';

interface ReferralFormData {
  candidate_name: string;
  candidate_email: string;
  candidate_phone: string;
  department: string;
  experience: string;
  skills: string;
  job_id: string;
  about_candidate: string;
  status: string;
}

// Generate experience options from 1-2 years to 29-30 years
const generateExperienceOptions = () => {
  const options = [];
  for (let i = 1; i < 30; i++) {
    options.push(`${i}-${i + 1} years`);
  }
  return options;
};

const EditReferral = memo(() => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuthStore();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState<ReferralFormData>({
    candidate_name: '',
    candidate_email: '',
    candidate_phone: '',
    department: '',
    experience: '',
    skills: '',
    job_id: '',
    about_candidate: '',
    status: 'submitted',
  });

  const [errors, setErrors] = useState<Partial<ReferralFormData>>({});

  // File upload states
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [existingResume, setExistingResume] = useState<string>('');
  const [existingPhoto, setExistingPhoto] = useState<string>('');

  // Data for dropdowns
  const [jobs, setJobs] = useState<any[]>([]);

  const experienceOptions = generateExperienceOptions();

  const departments = [
    'Engineering',
    'Product',
    'Design',
    'Marketing',
    'Sales',
    'Human Resources',
    'Finance',
    'Operations',
    'Customer Success',
    'Data & Analytics',
    'Legal',
    'IT',
  ];

  const skillsList = [
    'React', 'Angular', 'Vue.js', 'Node.js', 'Python', 'Java',
    'C#', '.NET', 'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes',
    'SQL', 'MongoDB', 'PostgreSQL', 'Product Management',
    'UI/UX Design', 'Agile', 'Scrum', 'Project Management',
    'Data Analysis', 'Machine Learning', 'DevOps', 'TypeScript',
    'JavaScript', 'Go', 'Rust', 'Flutter', 'React Native',
  ];

  useEffect(() => {
    fetchReferralDetails();
    fetchJobs();
  }, [id]);

  const fetchReferralDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/referrals/${id}`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setFormData({
          candidate_name: data.candidate_name || '',
          candidate_email: data.candidate_email || '',
          candidate_phone: data.candidate_phone || '',
          department: data.department || '',
          experience: data.experience || '',
          skills: data.skills || '',
          job_id: data.job_id?.toString() || '',
          about_candidate: data.about_candidate || '',
          status: data.status || 'submitted',
        });
        setExistingResume(data.resume_url || '');
        setExistingPhoto(data.candidate_photo_url || '');
        if (data.candidate_photo_url) {
          setPhotoPreview(data.candidate_photo_url);
        }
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

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/jobs`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setJobs(data);
      }
    } catch (err) {
      console.error('Error fetching jobs:', err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name as keyof ReferralFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!validTypes.includes(file.type)) {
        setError('Please upload a PDF or Word document for resume');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError('Resume file size must be less than 10MB');
        return;
      }
      setResumeFile(file);
      setError(null);
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        setError('Please upload a JPG or PNG image');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('Photo file size must be less than 5MB');
        return;
      }
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result as string);
      reader.readAsDataURL(file);
      setError(null);
    }
  };

  const removeResume = () => {
    setResumeFile(null);
    setExistingResume('');
  };

  const removePhoto = () => {
    setPhotoFile(null);
    setPhotoPreview('');
    setExistingPhoto('');
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ReferralFormData> = {};

    if (!formData.candidate_name.trim()) newErrors.candidate_name = 'Candidate name is required';
    if (!formData.candidate_email.trim()) newErrors.candidate_email = 'Email is required';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.experience) newErrors.experience = 'Experience is required';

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

      const submitData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        submitData.append(key, value);
      });

      if (resumeFile) {
        submitData.append('resume', resumeFile);
      }
      if (photoFile) {
        submitData.append('photo', photoFile);
      }

      const response = await fetch(`${API_BASE_URL}/referrals/${id}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: submitData,
      });

      if (response.ok) {
        navigate(`/referrals/${id}`);
      } else {
        const errorData = await response.json();
        setError(errorData.detail || 'Failed to update referral');
      }
    } catch (err) {
      setError('An error occurred while updating the referral');
      console.error('Error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/referrals')} className="p-2 hover:bg-gray-100 transition-colors">
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Edit Referral</h1>
          </div>
        </div>
        <div className="flex items-center justify-center py-12">
          <Loader className="h-8 w-8 animate-spin" style={{ color: 'rgb(0, 163, 97)' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(`/referrals/${id}`)} className="p-2 hover:bg-gray-100 transition-colors">
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Referral</h1>
          <p className="text-sm text-gray-600 mt-1">Update referral information</p>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-50 border border-red-200 p-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <div>
              <h3 className="text-sm font-semibold text-red-900">Error Updating Referral</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Basic Information */}
        <div className="bg-white border border-gray-200 p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Candidate Information</h2>

          <div className="space-y-4">
            {/* Row 1: Name, Department, Experience */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="candidate_name" className="block text-sm font-medium text-gray-700 mb-2">
                  Candidate Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="candidate_name"
                  name="candidate_name"
                  value={formData.candidate_name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.candidate_name ? 'border-red-500' : 'border-gray-300'} text-sm focus:outline-none focus:ring-2 focus:ring-green-500`}
                  placeholder="Enter full name"
                />
                {errors.candidate_name && <p className="text-xs text-red-600 mt-1">{errors.candidate_name}</p>}
              </div>

              <div>
                <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-2">
                  Department <span className="text-red-500">*</span>
                </label>
                <select
                  id="department"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.department ? 'border-red-500' : 'border-gray-300'} text-sm focus:outline-none focus:ring-2 focus:ring-green-500`}
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                {errors.department && <p className="text-xs text-red-600 mt-1">{errors.department}</p>}
              </div>

              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                  Experience <span className="text-red-500">*</span>
                </label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.experience ? 'border-red-500' : 'border-gray-300'} text-sm focus:outline-none focus:ring-2 focus:ring-green-500`}
                >
                  <option value="">Select Experience</option>
                  {experienceOptions.map(exp => (
                    <option key={exp} value={exp}>{exp}</option>
                  ))}
                </select>
                {errors.experience && <p className="text-xs text-red-600 mt-1">{errors.experience}</p>}
              </div>
            </div>

            {/* Row 2: Referred By, Skills, Job Title */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Referred By
                </label>
                <input
                  type="text"
                  value={user?.full_name || ''}
                  className="w-full px-4 py-2 border border-gray-300 text-sm bg-gray-50"
                  readOnly
                />
              </div>

              <div>
                <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-2">
                  Skills
                </label>
                <select
                  id="skills"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select Skills</option>
                  {skillsList.map(skill => (
                    <option key={skill} value={skill}>{skill}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="job_id" className="block text-sm font-medium text-gray-700 mb-2">
                  Job Title
                </label>
                <select
                  id="job_id"
                  name="job_id"
                  value={formData.job_id}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select Job</option>
                  {jobs.map(job => (
                    <option key={job.id} value={job.id}>{job.title}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 3: Email, Phone, Status */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="candidate_email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="candidate_email"
                  name="candidate_email"
                  value={formData.candidate_email}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${errors.candidate_email ? 'border-red-500' : 'border-gray-300'} text-sm focus:outline-none focus:ring-2 focus:ring-green-500`}
                  placeholder="username@domain.com"
                />
                {errors.candidate_email && <p className="text-xs text-red-600 mt-1">{errors.candidate_email}</p>}
              </div>

              <div>
                <label htmlFor="candidate_phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  id="candidate_phone"
                  name="candidate_phone"
                  value={formData.candidate_phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div>
                <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                >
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

        {/* About Candidate */}
        <div className="bg-white border border-gray-200 p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-4">About Candidate</h2>

          <div>
            <label htmlFor="about_candidate" className="block text-sm font-medium text-gray-700 mb-2">
              Brief Description
            </label>
            <textarea
              id="about_candidate"
              name="about_candidate"
              value={formData.about_candidate}
              onChange={handleChange}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="How do you know this candidate and what do you know about their work?"
            />
          </div>
        </div>

        {/* File Uploads */}
        <div className="bg-white border border-gray-200 p-5">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Attachments</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Resume Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Resume</label>
              {!resumeFile && !existingResume ? (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 cursor-pointer hover:border-green-500 hover:bg-gray-50 transition-colors">
                  <Upload className="h-6 w-6 text-gray-400 mb-2" />
                  <span className="text-xs text-gray-500">Upload Resume (PDF or Word)</span>
                  <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeChange} className="hidden" />
                </label>
              ) : (
                <div className="flex items-center justify-between p-3 border border-gray-300 bg-gray-50">
                  <span className="text-sm text-gray-700 truncate flex-1">{resumeFile?.name || existingResume}</span>
                  <button type="button" onClick={removeResume} className="ml-2 text-red-500 hover:text-red-700">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Photo</label>
              {!photoFile && !photoPreview ? (
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 cursor-pointer hover:border-green-500 hover:bg-gray-50 transition-colors">
                  <User className="h-6 w-6 text-gray-400 mb-2" />
                  <span className="text-xs text-gray-500">Upload Photo (JPG or PNG)</span>
                  <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                </label>
              ) : (
                <div className="relative h-32">
                  <img src={photoPreview} alt="Candidate" className="w-full h-full object-cover border border-gray-300" />
                  <button
                    type="button"
                    onClick={removePhoto}
                    className="absolute top-2 right-2 p-1 bg-red-500 text-white hover:bg-red-600 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate(`/referrals/${id}`)}
            className="px-4 py-2 text-sm text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 transition-colors"
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: 'rgb(0, 163, 97)' }}
            onMouseEnter={(e) => !submitting && (e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)')}
            onMouseLeave={(e) => !submitting && (e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)')}
          >
            {submitting ? (
              <>
                <Loader className="h-4 w-4 animate-spin" />
                Updating...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Update Referral
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
});

EditReferral.displayName = 'EditReferral';

export default EditReferral;