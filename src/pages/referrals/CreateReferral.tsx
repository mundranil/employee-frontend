// export default CreateReferral;

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Upload, User, AlertCircle, ChevronDown, X, CheckCircle, ArrowLeft, FileText } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const API_BASE_URL = 'http://localhost:8000/api';

const departments = [
  'Engineering', 'Product', 'Design', 'Marketing', 'Sales',
  'Human Resources', 'Finance', 'Operations', 'Customer Success',
  'Data & Analytics', 'Legal', 'IT'
];

const skillsList = [
  'React', 'Angular', 'Vue.js', 'Node.js', 'Python', 'Java',
  'C#', '.NET', 'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes',
  'SQL', 'MongoDB', 'PostgreSQL', 'Product Management',
  'UI/UX Design', 'Agile', 'Scrum', 'Project Management',
  'Data Analysis', 'Machine Learning', 'DevOps'
];

const generateExperienceOptions = () => {
  const options = [];
  for (let i = 1; i < 30; i++) {
    options.push(`${i}-${i + 1} years`);
  }
  return options;
};

const CreateReferral = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const skillsDropdownRef = useRef<HTMLDivElement>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    candidate_name: '',
    candidate_email: '',
    candidate_phone: '',
    department: '',
    experience: '',
    skills: [] as string[],
    job_id: '',
    about_candidate: '',
  });

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);
  const [skillsDropdownOpen, setSkillsDropdownOpen] = useState(false);

  const experienceOptions = generateExperienceOptions();

  useEffect(() => { fetchJobs(); }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (skillsDropdownRef.current && !skillsDropdownRef.current.contains(event.target as Node)) {
        setSkillsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/jobs`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setJobs(data.filter((job: any) => job.status === 'open'));
      }
    } catch (err) {
      console.error('Error fetching jobs:', err);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
    if (errors.skills) setErrors(prev => ({ ...prev, skills: '' }));
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, resume: 'Please upload a PDF or Word document' }));
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, resume: 'Resume must be less than 10MB' }));
        return;
      }
      setResumeFile(file);
      if (errors.resume) setErrors(prev => ({ ...prev, resume: '' }));
    }
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({ ...prev, photo: 'Please upload a JPG or PNG image' }));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, photo: 'Photo must be less than 5MB' }));
        return;
      }
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const removeResume = () => setResumeFile(null);
  const removePhoto = () => { setPhotoFile(null); setPhotoPreview(''); };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.candidate_name.trim()) newErrors.candidate_name = 'Candidate name is required';
    if (!formData.candidate_email.trim()) newErrors.candidate_email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.candidate_email)) newErrors.candidate_email = 'Invalid email address';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.experience) newErrors.experience = 'Experience is required';
    if (formData.skills.length === 0) newErrors.skills = 'At least one skill is required';
    if (!formData.job_id) newErrors.job_id = 'Job role is required';
    if (!resumeFile) newErrors.resume = 'Resume is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const submitData = new FormData();
      submitData.append('candidate_name', formData.candidate_name);
      submitData.append('candidate_email', formData.candidate_email);
      if (formData.candidate_phone) submitData.append('candidate_phone', formData.candidate_phone);
      submitData.append('department', formData.department);
      submitData.append('experience', formData.experience);
      submitData.append('skills', formData.skills.join(', '));
      submitData.append('job_id', formData.job_id);
      if (formData.about_candidate) submitData.append('about_candidate', formData.about_candidate);
      submitData.append('referred_by', user?.id?.toString() || '');
      if (resumeFile) submitData.append('resume', resumeFile);
      if (photoFile) submitData.append('photo', photoFile);

      const response = await fetch(`${API_BASE_URL}/referrals`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: submitData,
      });

      if (response.ok) {
        setSuccess(true);
        setTimeout(() => navigate('/referrals'), 1500);
      } else {
        const errorData = await response.json();
        setErrors({ submit: errorData.detail || 'Failed to submit referral' });
      }
    } catch (err) {
      setErrors({ submit: 'An error occurred while submitting the referral' });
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
          <p className="text-[#1e8449] font-medium text-sm">Referral submitted successfully! Redirecting...</p>
        </div>
      )}

      <div className="bg-[#f2f8fd] border border-[#0073bb] rounded p-4 mb-6 flex gap-3 items-start">
        <AlertCircle className="w-5 h-5 text-[#0073bb] shrink-0 mt-0.5" />
        <div>
          <h4 className="text-[#0073bb] font-bold text-sm mb-1">Referral Guidelines</h4>
          <p className="text-sm text-[#16191f]">
            Employees are eligible for a referral bonus if the candidate is hired and remains employed for <strong>90 days</strong>. Please verify the candidate's skills before referring.
          </p>
        </div>
      </div>

      <form id="referral-form" onSubmit={handleSubmit}>
        {/* Candidate Information Card */}
        <div className="bg-white border border-[#d5d9d9] rounded mb-5">
          <div className="border-b border-[#d5d9d9] px-6 py-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#16191f]">Candidate Information</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/referrals')}
              className="text-[rgb(0,128,77)] text-sm font-medium hover:text-[rgb(0,110,65)] cursor-pointer flex items-center gap-1 shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              Referral List
            </button>
          </div>

          <div className="p-6">
            {errors.submit && (
              <div className="mb-6 p-4 bg-[#fef2f2] border border-[#f5c6cb] rounded flex items-start gap-3">
                <X className="h-5 w-5 text-[#d13212] shrink-0 mt-0.5" />
                <p className="text-sm text-[#d13212]">{errors.submit}</p>
              </div>
            )}

            {/* Row 1: Name, Department, Experience */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 mb-5">
              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Candidate Name <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="text"
                  name="candidate_name"
                  value={formData.candidate_name}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.candidate_name ? errorInputClass : ''}`}
                  placeholder="Jane Smith"
                />
                {errors.candidate_name && <p className="text-[#d13212] text-xs mt-1">{errors.candidate_name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Department <span className="text-[#d13212]">*</span>
                </label>
                <div className="relative">
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className={`${selectClass} ${errors.department ? errorInputClass : ''}`}
                  >
                    <option value="">Select Department</option>
                    {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#687078] pointer-events-none" />
                </div>
                {errors.department && <p className="text-[#d13212] text-xs mt-1">{errors.department}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Experience <span className="text-[#d13212]">*</span>
                </label>
                <div className="relative">
                  <select
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className={`${selectClass} ${errors.experience ? errorInputClass : ''}`}
                  >
                    <option value="">Select Experience</option>
                    {experienceOptions.map(exp => <option key={exp} value={exp}>{exp}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#687078] pointer-events-none" />
                </div>
                {errors.experience && <p className="text-[#d13212] text-xs mt-1">{errors.experience}</p>}
              </div>
            </div>

            {/* Row 2: Referred By, Skills, Job Title */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 mb-5">
              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">Referred By</label>
                <input
                  type="text"
                  // value={user?.name || user?.email || 'HR Manager'}
                  disabled
                  className={`${inputClass} bg-[#f2f3f3] text-[#545b64]`}
                />
              </div>

              <div ref={skillsDropdownRef}>
                <label className="block text-sm font-medium text-[#16191f] mb-2">Skills</label>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setSkillsDropdownOpen(!skillsDropdownOpen)}
                    className={`w-full text-left px-3 py-2.5 text-sm bg-white border ${errors.skills ? 'border-[#d13212]' : 'border-[#d5d9d9]'} rounded focus:border-[#0073bb] focus:ring-1 focus:ring-[#0073bb] focus:outline-none cursor-pointer flex items-center justify-between`}
                  >
                    <span className={formData.skills.length > 0 ? 'text-[#16191f]' : 'text-[#687078]'}>
                      {formData.skills.length > 0 ? `${formData.skills.length} selected` : 'Select Skills'}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-[#687078] transition-transform ${skillsDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {skillsDropdownOpen && (
                    <div className="absolute z-20 w-full mt-1 bg-white border border-[#d5d9d9] rounded shadow-lg max-h-48 overflow-y-auto">
                      {skillsList.map(skill => (
                        <label key={skill} className="flex items-center gap-2 px-3 py-2 hover:bg-[#f2f3f3] cursor-pointer text-sm">
                          <input
                            type="checkbox"
                            checked={formData.skills.includes(skill)}
                            onChange={() => handleSkillToggle(skill)}
                            className="w-4 h-4 accent-[rgb(0,128,77)]"
                          />
                          {skill}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
                {formData.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {formData.skills.map(skill => (
                      <span key={skill} className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#e7f3ff] text-[#0073bb] text-xs font-medium rounded">
                        {skill}
                        <button type="button" onClick={() => handleSkillToggle(skill)} className="hover:text-[#d13212]">
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                {errors.skills && <p className="text-[#d13212] text-xs mt-1">{errors.skills}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">Job Title</label>
                <div className="relative">
                  <select
                    name="job_id"
                    value={formData.job_id}
                    onChange={handleChange}
                    className={`${selectClass} ${errors.job_id ? errorInputClass : ''}`}
                  >
                    <option value="">Senior Software Engineer</option>
                    {jobs.map(job => (
                      <option key={job.id} value={job.id}>{job.title || job.job_title}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#687078] pointer-events-none" />
                </div>
                {errors.job_id && <p className="text-[#d13212] text-xs mt-1">{errors.job_id}</p>}
              </div>
            </div>

            {/* Row 3: Email, Phone, Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 mb-5">
              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">
                  Email <span className="text-[#d13212]">*</span>
                </label>
                <input
                  type="email"
                  name="candidate_email"
                  value={formData.candidate_email}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.candidate_email ? errorInputClass : ''}`}
                  placeholder="jane.smith@email.com"
                />
                {errors.candidate_email && <p className="text-[#d13212] text-xs mt-1">{errors.candidate_email}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">Phone</label>
                <input
                  type="tel"
                  name="candidate_phone"
                  value={formData.candidate_phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="+1-555-0100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-2">Status</label>
                <div className="relative">
                  <select
                    disabled
                    className={`${selectClass} bg-[#f2f3f3] text-[#545b64]`}
                  >
                    <option value="submitted">Submitted</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#687078] pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Row 4: About Candidate */}
            <div>
              <label className="block text-sm font-medium text-[#16191f] mb-2">About Candidate</label>
              <textarea
                name="about_candidate"
                value={formData.about_candidate}
                onChange={handleChange}
                rows={3}
                className="w-full px-3 py-2.5 text-sm bg-white border border-[#d5d9d9] rounded focus:border-[#0073bb] focus:ring-1 focus:ring-[#0073bb] focus:outline-none resize-none placeholder-[#687078]"
                placeholder="Why is this candidate a good fit?"
              />
            </div>
          </div>
        </div>

        {/* Attachments Card */}
        <div className="bg-white border border-[#d5d9d9] rounded mb-5">
          <div className="border-b border-[#d5d9d9] px-6 py-4">
            <h2 className="text-base font-bold text-[#16191f]">Attachments</h2>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Resume Upload */}
              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-3">
                  Resume <span className="text-[#d13212]">*</span>
                </label>
                {resumeFile ? (
                  <div className="flex items-center justify-between p-4 bg-[#d5f5e3] border border-[rgb(0,128,77)] rounded">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-[rgb(0,128,77)]" />
                      <div>
                        <p className="text-sm font-medium text-[#16191f]">{resumeFile.name}</p>
                        <p className="text-xs text-[#545b64]">{(resumeFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removeResume}
                      className="p-1.5 text-[#545b64] hover:text-[#d13212] hover:bg-[#fef2f2] rounded cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className={`flex flex-col items-center justify-center h-28 border-2 border-dashed ${errors.resume ? 'border-[#d13212]' : 'border-[#d5d9d9]'} rounded cursor-pointer hover:border-[#aab7b8] hover:bg-[#fafafa] transition-colors`}>
                    <Upload className="h-6 w-6 text-[#687078] mb-2" />
                    <span className="text-sm text-[#545b64]">Upload Resume (PDF or Word)</span>
                    <input
                      ref={resumeInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleResumeChange}
                      className="hidden"
                    />
                  </label>
                )}
                {errors.resume && <p className="text-[#d13212] text-xs mt-1">{errors.resume}</p>}
              </div>

              {/* Photo Upload */}
              <div>
                <label className="block text-sm font-medium text-[#16191f] mb-3">Photo</label>
                {photoFile ? (
                  <div className="flex items-center justify-between p-4 bg-[#d5f5e3] border border-[rgb(0,128,77)] rounded">
                    <div className="flex items-center gap-3">
                      {photoPreview && <img src={photoPreview} alt="Preview" className="w-10 h-10 rounded-full object-cover" />}
                      <div>
                        <p className="text-sm font-medium text-[#16191f]">{photoFile.name}</p>
                        <p className="text-xs text-[#545b64]">{(photoFile.size / 1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={removePhoto}
                      className="p-1.5 text-[#545b64] hover:text-[#d13212] hover:bg-[#fef2f2] rounded cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center h-28 border-2 border-dashed border-[#d5d9d9] rounded cursor-pointer hover:border-[#aab7b8] hover:bg-[#fafafa] transition-colors">
                    <User className="h-6 w-6 text-[#687078] mb-2" />
                    <span className="text-sm text-[#545b64]">Upload Photo (JPG or PNG)</span>
                    <input
                      ref={photoInputRef}
                      type="file"
                      accept=".jpg,.jpeg,.png"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                  </label>
                )}
                {errors.photo && <p className="text-[#d13212] text-xs mt-1">{errors.photo}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/referrals')}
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
            {loading ? 'Submitting...' : 'Submit Referral'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateReferral;
