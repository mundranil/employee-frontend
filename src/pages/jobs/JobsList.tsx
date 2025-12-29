import { memo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Plus, Search, Users, AlertCircle, Loader } from 'lucide-react';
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

  // Fetch jobs from backend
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

      if (!response.ok) {
        throw new Error('Failed to fetch jobs');
      }

      const data = await response.json();
      setJobs(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  // Get unique departments from jobs
  const departments = ['all', ...Array.from(new Set(jobs.map(job => job?.department).filter(Boolean)))];

  // Filter jobs
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = (job?.title?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
                          (job?.department?.toLowerCase() || '').includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job?.status === statusFilter;
    const matchesDepartment = departmentFilter === 'all' || job?.department === departmentFilter;
    return matchesSearch && matchesStatus && matchesDepartment;
  });

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      open: { label: 'Open', class: 'bg-green-100 text-green-800' },
      closed: { label: 'Closed', class: 'bg-gray-100 text-gray-800' },
      on_hold: { label: 'On Hold', class: 'bg-amber-100 text-amber-800' },
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.open;
    return <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${config.class}`}>{config.label}</span>;
  };

  // Calculate stats
  const stats = {
    total: jobs.length,
    open: jobs.filter(j => j?.status === 'open').length,
    totalReferrals: jobs.reduce((sum, j) => sum + (j?.referral_count || 0), 0),
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Loader className="h-8 w-8 animate-spin text-gray-400 mx-auto mb-4" />
          <p className="text-sm text-gray-600">Loading jobs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 p-5">
        <div className="flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-red-600" />
          <div>
            <h3 className="text-sm font-semibold text-red-900">Error Loading Jobs</h3>
            <p className="text-sm text-red-700 mt-1">{error}</p>
          </div>
        </div>
        <button
          onClick={fetchJobs}
          className="mt-3 px-4 py-2 text-sm text-white"
          style={{ backgroundColor: 'rgb(0, 163, 97)' }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Job Openings</h1>
          <p className="text-sm text-gray-600 mt-1">Manage job postings and track referrals</p>
        </div>
        <button
          onClick={() => navigate('/jobs/create')}
          className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors"
          style={{ backgroundColor: 'rgb(0, 163, 97)' }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)'}
        >
          <Plus className="h-4 w-4" />
          Post New Job
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white border border-gray-200 p-5 hover:shadow-md transition-all">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-blue-50 flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Jobs</p>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-5 hover:shadow-md transition-all">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-green-50 flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Open Positions</p>
              <p className="text-2xl font-bold text-gray-900">{stats.open}</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-5 hover:shadow-md transition-all">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-purple-50 flex items-center justify-center">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Referrals</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalReferrals}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200 p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title or department..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="all">All Status</option>
              <option value="open">Open</option>
              <option value="closed">Closed</option>
              <option value="on_hold">On Hold</option>
            </select>
          </div>

          {/* Department Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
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

      {/* Jobs Table */}
      <div className="bg-white border border-gray-200">
        <div className="p-5 border-b border-gray-200">
          <h2 className="text-base font-semibold text-gray-900">
            {filteredJobs.length} {filteredJobs.length === 1 ? 'Position' : 'Positions'} Found
          </h2>
        </div>

        {filteredJobs.length === 0 ? (
          <div className="p-12 text-center">
            <Briefcase className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-sm font-medium text-gray-900 mb-2">No jobs found</h3>
            <p className="text-sm text-gray-600">
              {searchTerm || statusFilter !== 'all' || departmentFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'Post your first job to get started'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Position</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Department</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Location</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Experience</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Referrals</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Posted</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{job.title || 'Untitled'}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.department || 'N/A'}</span></td>
                    <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.location || 'N/A'}</span></td>
                    <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.experience_required || 'N/A'}</span></td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">{job.referral_count || 0}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-sm text-gray-600">
                        {job.created_at ? new Date(job.created_at).toLocaleDateString() : 'N/A'}
                      </span>
                    </td>
                    <td className="px-5 py-4">{getStatusBadge(job.status || 'open')}</td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => navigate(`/jobs/${job.id}`)}
                        className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        view details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
});

JobsList.displayName = 'JobsList';

export default JobsList;