// // import { memo, useMemo } from 'react';
// // import { useNavigate } from 'react-router-dom';
// // import { 
// //   Briefcase, Users, CheckCircle, Clock, XCircle, 
// //   Package, TrendingUp, AlertCircle, Plus, ArrowRight 
// // } from 'lucide-react';
// // import { useAuthStore } from '../../store/authStore';

// // // Admin/HR/Hiring Manager Dashboard
// // const AdminHRDashboard = memo(() => {
// //   const navigate = useNavigate();

// //   const openJobs = [
// //     { id: 1, title: 'Senior Full Stack Developer', department: 'Engineering', experience: '5-7 years', status: 'open', referrals: 12, posted: '2024-12-15' },
// //     { id: 2, title: 'DevOps Engineer', department: 'Engineering', experience: '3-5 years', status: 'open', referrals: 8, posted: '2024-12-18' },
// //     { id: 3, title: 'Product Manager', department: 'Product', experience: '4-6 years', status: 'open', referrals: 15, posted: '2024-12-10' },
// //     { id: 4, title: 'UI/UX Designer', department: 'Design', experience: '2-4 years', status: 'open', referrals: 6, posted: '2024-12-20' },
// //     { id: 5, title: 'Data Analyst', department: 'Analytics', experience: '2-3 years', status: 'open', referrals: 9, posted: '2024-12-12' },
// //     { id: 6, title: 'Backend Developer', department: 'Engineering', experience: '3-5 years', status: 'open', referrals: 11, posted: '2024-12-16' },
// //   ];

// //   return (
// //     <div className="space-y-6">
// //       {/* Stats Cards Row */}
// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //         {/* Card 1: Open Positions */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-3">
// //               <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
// //                 <CheckCircle className="h-6 w-6 text-green-600" />
// //               </div>
// //               <div>
// //                 <p className="text-sm text-gray-600">Open Positions</p>
// //                 <p className="text-2xl font-semibold text-gray-900 mt-1">12</p>
// //               </div>
// //             </div>
// //             <div className="text-right">
// //               <div className="flex items-center gap-1 text-green-600">
// //                 <TrendingUp className="h-4 w-4" />
// //                 <span className="text-sm font-medium">+3</span>
// //               </div>
// //               <p className="text-xs text-gray-500 mt-1">This month</p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Card 2: Total Referrals */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-3">
// //               <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
// //                 <Users className="h-6 w-6 text-blue-600" />
// //               </div>
// //               <div>
// //                 <p className="text-sm text-gray-600">Total Referrals</p>
// //                 <p className="text-2xl font-semibold text-gray-900 mt-1">48</p>
// //               </div>
// //             </div>
// //             <div className="text-right">
// //               <div className="flex items-center gap-1 text-blue-600">
// //                 <TrendingUp className="h-4 w-4" />
// //                 <span className="text-sm font-medium">+12</span>
// //               </div>
// //               <p className="text-xs text-gray-500 mt-1">This month</p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Card 3: Pending Review */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-3">
// //               <div className="h-12 w-12 bg-amber-50 rounded-lg flex items-center justify-center">
// //                 <Clock className="h-6 w-6 text-amber-600" />
// //               </div>
// //               <div>
// //                 <p className="text-sm text-gray-600">Pending Review</p>
// //                 <p className="text-2xl font-semibold text-gray-900 mt-1">17</p>
// //               </div>
// //             </div>
// //             <div className="text-right">
// //               <button
// //                 onClick={() => navigate('/referrals')}
// //                 className="px-3 py-1.5 text-xs bg-amber-500 text-white rounded hover:bg-amber-600 transition-colors"
// //               >
// //                 Review
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Open Positions Table */}
// //       <div className="bg-white rounded-lg shadow-sm border border-gray-200">
// //         <div className="p-6 border-b border-gray-200 flex items-center justify-between">
// //           <div>
// //             <h2 className="text-lg font-semibold text-gray-900">Open Positions</h2>
// //             <p className="text-sm text-gray-500 mt-1">Active job postings accepting referrals</p>
// //           </div>
// //           <button
// //             onClick={() => navigate('/jobs/create')}
// //             className="flex items-center gap-2 px-4 py-2 bg-rxb-500 text-white rounded-lg hover:bg-rxb-600 transition-colors"
// //           >
// //             <Plus className="h-4 w-4" />
// //             New Job Posting
// //           </button>
// //         </div>

// //         <div className="overflow-x-auto">
// //           <table className="w-full">
// //             <thead className="bg-gray-50 border-b border-gray-200">
// //               <tr>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Position
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Department
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Experience
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Referrals
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Posted Date
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Status
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Action
// //                 </th>
// //               </tr>
// //             </thead>
// //             <tbody className="divide-y divide-gray-200">
// //               {openJobs.map((job) => (
// //                 <tr key={job.id} className="hover:bg-gray-50 transition-colors">
// //                   <td className="px-6 py-4">
// //                     <div className="flex items-center gap-2">
// //                       <Briefcase className="h-4 w-4 text-gray-400" />
// //                       <span className="text-sm font-medium text-gray-900">{job.title}</span>
// //                     </div>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <span className="text-sm text-gray-600">{job.department}</span>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <span className="text-sm text-gray-600">{job.experience}</span>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <div className="flex items-center gap-2">
// //                       <Users className="h-4 w-4 text-blue-500" />
// //                       <span className="text-sm font-medium text-gray-900">{job.referrals}</span>
// //                     </div>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <span className="text-sm text-gray-600">{job.posted}</span>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
// //                       Open
// //                     </span>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <button
// //                       onClick={() => navigate(`/jobs/${job.id}`)}
// //                       className="text-sm text-rxb-600 hover:text-rxb-700 font-medium"
// //                     >
// //                       View Details →
// //                     </button>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>

// //         <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
// //           <p className="text-sm text-gray-600">Showing {openJobs.length} of {openJobs.length} positions</p>
// //           <button
// //             onClick={() => navigate('/jobs')}
// //             className="text-sm text-rxb-600 hover:text-rxb-700 font-medium"
// //           >
// //             View All Jobs →
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // });

// // // Employee Dashboard
// // const EmployeeDashboard = memo(() => {
// //   const navigate = useNavigate();

// //   const myReferrals = [
// //     { id: 1, candidateName: 'John Smith', jobTitle: 'Senior Full Stack Developer', status: 'shortlisted', submittedDate: '2024-12-20', lastUpdate: '2024-12-26' },
// //     { id: 2, candidateName: 'Sarah Johnson', jobTitle: 'DevOps Engineer', status: 'under_review', submittedDate: '2024-12-18', lastUpdate: '2024-12-22' },
// //     { id: 3, candidateName: 'Michael Brown', jobTitle: 'Product Manager', status: 'submitted', submittedDate: '2024-12-15', lastUpdate: '2024-12-15' },
// //     { id: 4, candidateName: 'Emily Davis', jobTitle: 'UI/UX Designer', status: 'selected', submittedDate: '2024-12-10', lastUpdate: '2024-12-25' },
// //     { id: 5, candidateName: 'Robert Wilson', jobTitle: 'Backend Developer', status: 'submitted', submittedDate: '2024-12-22', lastUpdate: '2024-12-22' },
// //   ];

// //   const getStatusBadge = (status: string) => {
// //     const statusConfig = {
// //       submitted: { label: 'Submitted', class: 'bg-blue-100 text-blue-800' },
// //       under_review: { label: 'Under Review', class: 'bg-amber-100 text-amber-800' },
// //       shortlisted: { label: 'Shortlisted', class: 'bg-purple-100 text-purple-800' },
// //       selected: { label: 'Selected', class: 'bg-green-100 text-green-800' },
// //       rejected: { label: 'Rejected', class: 'bg-red-100 text-red-800' },
// //     };
// //     const config = statusConfig[status as keyof typeof statusConfig];
// //     return (
// //       <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.class}`}>
// //         {config.label}
// //       </span>
// //     );
// //   };

// //   return (
// //     <div className="space-y-6">
// //       {/* Stats Cards Row */}
// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //         {/* Card 1: Total Referrals */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-3">
// //               <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
// //                 <Users className="h-6 w-6 text-blue-600" />
// //               </div>
// //               <div>
// //                 <p className="text-sm text-gray-600">Total Referrals</p>
// //                 <p className="text-2xl font-semibold text-gray-900 mt-1">7</p>
// //               </div>
// //             </div>
// //             <div className="text-right">
// //               <p className="text-sm font-medium text-gray-900">All Time</p>
// //               <p className="text-xs text-gray-500 mt-1">Since joining</p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Card 2: Successful Hires */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-3">
// //               <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
// //                 <CheckCircle className="h-6 w-6 text-green-600" />
// //               </div>
// //               <div>
// //                 <p className="text-sm text-gray-600">Successful Hires</p>
// //                 <p className="text-2xl font-semibold text-gray-900 mt-1">1</p>
// //               </div>
// //             </div>
// //             <div className="text-right">
// //               <p className="text-sm font-medium text-green-600">14%</p>
// //               <p className="text-xs text-gray-500 mt-1">Success rate</p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Card 3: In Progress */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-3">
// //               <div className="h-12 w-12 bg-purple-50 rounded-lg flex items-center justify-center">
// //                 <Clock className="h-6 w-6 text-purple-600" />
// //               </div>
// //               <div>
// //                 <p className="text-sm text-gray-600">In Progress</p>
// //                 <p className="text-2xl font-semibold text-gray-900 mt-1">5</p>
// //               </div>
// //             </div>
// //             <div className="text-right">
// //               <button
// //                 onClick={() => navigate('/referrals/create')}
// //                 className="px-3 py-1.5 text-xs bg-rxb-500 text-white rounded hover:bg-rxb-600 transition-colors"
// //               >
// //                 + Refer
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* My Referrals Table */}
// //       <div className="bg-white rounded-lg shadow-sm border border-gray-200">
// //         <div className="p-6 border-b border-gray-200 flex items-center justify-between">
// //           <div>
// //             <h2 className="text-lg font-semibold text-gray-900">My Referrals</h2>
// //             <p className="text-sm text-gray-500 mt-1">Track your candidate referrals and their status</p>
// //           </div>
// //           <button
// //             onClick={() => navigate('/referrals/create')}
// //             className="flex items-center gap-2 px-4 py-2 bg-rxb-500 text-white rounded-lg hover:bg-rxb-600 transition-colors"
// //           >
// //             <Plus className="h-4 w-4" />
// //             New Referral
// //           </button>
// //         </div>

// //         <div className="overflow-x-auto">
// //           <table className="w-full">
// //             <thead className="bg-gray-50 border-b border-gray-200">
// //               <tr>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Candidate Name
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Position Applied
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Status
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Submitted Date
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Last Update
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Action
// //                 </th>
// //               </tr>
// //             </thead>
// //             <tbody className="divide-y divide-gray-200">
// //               {myReferrals.map((referral) => (
// //                 <tr key={referral.id} className="hover:bg-gray-50 transition-colors">
// //                   <td className="px-6 py-4">
// //                     <div className="flex items-center gap-2">
// //                       <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
// //                         <span className="text-xs font-medium text-gray-600">
// //                           {referral.candidateName.split(' ').map(n => n[0]).join('')}
// //                         </span>
// //                       </div>
// //                       <span className="text-sm font-medium text-gray-900">{referral.candidateName}</span>
// //                     </div>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <span className="text-sm text-gray-600">{referral.jobTitle}</span>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     {getStatusBadge(referral.status)}
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <span className="text-sm text-gray-600">{referral.submittedDate}</span>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <span className="text-sm text-gray-600">{referral.lastUpdate}</span>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <button
// //                       onClick={() => navigate(`/referrals/${referral.id}`)}
// //                       className="text-sm text-rxb-600 hover:text-rxb-700 font-medium"
// //                     >
// //                       View Details →
// //                     </button>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>

// //         <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
// //           <p className="text-sm text-gray-600">Showing {myReferrals.length} of {myReferrals.length} referrals</p>
// //           <button
// //             onClick={() => navigate('/referrals')}
// //             className="text-sm text-rxb-600 hover:text-rxb-700 font-medium"
// //           >
// //             View All Referrals →
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // });

// // // Inventory Manager Dashboard
// // const InventoryDashboard = memo(() => {
// //   const navigate = useNavigate();

// //   const assets = [
// //     { id: 1, serialNumber: 'LPT-2024-0145', category: 'Laptop', model: 'MacBook Pro 16"', assignee: 'John Smith', department: 'Engineering', status: 'assigned', assignedDate: '2024-12-01' },
// //     { id: 2, serialNumber: 'LPT-2024-0146', category: 'Laptop', model: 'Dell XPS 15', assignee: 'Sarah Johnson', department: 'Marketing', status: 'assigned', assignedDate: '2024-12-05' },
// //     { id: 3, serialNumber: 'LPT-2024-0147', category: 'Laptop', model: 'MacBook Pro 14"', assignee: null, department: null, status: 'available', assignedDate: null },
// //     { id: 4, serialNumber: 'MON-2024-0089', category: 'Monitor', model: 'Dell UltraSharp 27"', assignee: 'Michael Brown', department: 'Design', status: 'assigned', assignedDate: '2024-11-28' },
// //     { id: 5, serialNumber: 'LPT-2024-0148', category: 'Laptop', model: 'ThinkPad X1', assignee: null, department: null, status: 'under_repair', assignedDate: null },
// //     { id: 6, serialNumber: 'KEY-2024-0234', category: 'Keyboard', model: 'Logitech MX Keys', assignee: null, department: null, status: 'available', assignedDate: null },
// //   ];

// //   const getStatusBadge = (status: string) => {
// //     const statusConfig = {
// //       available: { label: 'Available', class: 'bg-green-100 text-green-800' },
// //       assigned: { label: 'Assigned', class: 'bg-blue-100 text-blue-800' },
// //       under_repair: { label: 'Under Repair', class: 'bg-amber-100 text-amber-800' },
// //       retired: { label: 'Retired', class: 'bg-gray-100 text-gray-800' },
// //     };
// //     const config = statusConfig[status as keyof typeof statusConfig];
// //     return (
// //       <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.class}`}>
// //         {config.label}
// //       </span>
// //     );
// //   };

// //   return (
// //     <div className="space-y-6">
// //       {/* Stats Cards Row */}
// //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //         {/* Card 1: Total Assets */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-3">
// //               <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
// //                 <Package className="h-6 w-6 text-blue-600" />
// //               </div>
// //               <div>
// //                 <p className="text-sm text-gray-600">Total Assets</p>
// //                 <p className="text-2xl font-semibold text-gray-900 mt-1">150</p>
// //               </div>
// //             </div>
// //             <div className="text-right">
// //               <p className="text-sm font-medium text-gray-900">Inventory</p>
// //               <p className="text-xs text-gray-500 mt-1">All categories</p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Card 2: Available */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-3">
// //               <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
// //                 <CheckCircle className="h-6 w-6 text-green-600" />
// //               </div>
// //               <div>
// //                 <p className="text-sm text-gray-600">Available</p>
// //                 <p className="text-2xl font-semibold text-gray-900 mt-1">60</p>
// //               </div>
// //             </div>
// //             <div className="text-right">
// //               <p className="text-sm font-medium text-green-600">40%</p>
// //               <p className="text-xs text-gray-500 mt-1">Ready to assign</p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Card 3: Assigned */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center gap-3">
// //               <div className="h-12 w-12 bg-purple-50 rounded-lg flex items-center justify-center">
// //                 <Users className="h-6 w-6 text-purple-600" />
// //               </div>
// //               <div>
// //                 <p className="text-sm text-gray-600">Assigned</p>
// //                 <p className="text-2xl font-semibold text-gray-900 mt-1">75</p>
// //               </div>
// //             </div>
// //             <div className="text-right">
// //               <button
// //                 onClick={() => navigate('/inventory/create')}
// //                 className="px-3 py-1.5 text-xs bg-rxb-500 text-white rounded hover:bg-rxb-600 transition-colors"
// //               >
// //                 + Add Asset
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Assets Table */}
// //       <div className="bg-white rounded-lg shadow-sm border border-gray-200">
// //         <div className="p-6 border-b border-gray-200 flex items-center justify-between">
// //           <div>
// //             <h2 className="text-lg font-semibold text-gray-900">Asset Inventory</h2>
// //             <p className="text-sm text-gray-500 mt-1">Manage and track all company assets</p>
// //           </div>
// //           <button
// //             onClick={() => navigate('/inventory/create')}
// //             className="flex items-center gap-2 px-4 py-2 bg-rxb-500 text-white rounded-lg hover:bg-rxb-600 transition-colors"
// //           >
// //             <Plus className="h-4 w-4" />
// //             Add New Asset
// //           </button>
// //         </div>

// //         <div className="overflow-x-auto">
// //           <table className="w-full">
// //             <thead className="bg-gray-50 border-b border-gray-200">
// //               <tr>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Serial Number
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Category
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Model
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Assigned To
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Department
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Status
// //                 </th>
// //                 <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
// //                   Action
// //                 </th>
// //               </tr>
// //             </thead>
// //             <tbody className="divide-y divide-gray-200">
// //               {assets.map((asset) => (
// //                 <tr key={asset.id} className="hover:bg-gray-50 transition-colors">
// //                   <td className="px-6 py-4">
// //                     <div className="flex items-center gap-2">
// //                       <Package className="h-4 w-4 text-gray-400" />
// //                       <span className="text-sm font-medium text-gray-900 font-mono">{asset.serialNumber}</span>
// //                     </div>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <span className="text-sm text-gray-600">{asset.category}</span>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <span className="text-sm text-gray-600">{asset.model}</span>
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     {asset.assignee ? (
// //                       <span className="text-sm text-gray-900">{asset.assignee}</span>
// //                     ) : (
// //                       <span className="text-sm text-gray-400">—</span>
// //                     )}
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     {asset.department ? (
// //                       <span className="text-sm text-gray-600">{asset.department}</span>
// //                     ) : (
// //                       <span className="text-sm text-gray-400">—</span>
// //                     )}
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     {getStatusBadge(asset.status)}
// //                   </td>
// //                   <td className="px-6 py-4">
// //                     <button
// //                       onClick={() => navigate(`/inventory/${asset.id}`)}
// //                       className="text-sm text-rxb-600 hover:text-rxb-700 font-medium"
// //                     >
// //                       Manage →
// //                     </button>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>

// //         <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
// //           <p className="text-sm text-gray-600">Showing {assets.length} of 150 assets</p>
// //           <button
// //             onClick={() => navigate('/inventory')}
// //             className="text-sm text-rxb-600 hover:text-rxb-700 font-medium"
// //           >
// //             View All Assets →
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // });

// // // Main Dashboard Component
// // const Dashboard = memo(() => {
// //   const { user } = useAuthStore();

// //   const dashboardContent = useMemo(() => {
// //     if (user?.role === 'admin' || user?.role === 'hr' || user?.role === 'hiring_manager') {
// //       return <AdminHRDashboard />;
// //     } else if (user?.role === 'inventory_manager') {
// //       return <InventoryDashboard />;
// //     } else {
// //       return <EmployeeDashboard />;
// //     }
// //   }, [user?.role]);

// //   return <div>{dashboardContent}</div>;
// // });

// // Dashboard.displayName = 'Dashboard';
// // AdminHRDashboard.displayName = 'AdminHRDashboard';
// // EmployeeDashboard.displayName = 'EmployeeDashboard';
// // InventoryDashboard.displayName = 'InventoryDashboard';

// // export default Dashboard;
// import { memo, useMemo } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { 
//   Briefcase, Users, CheckCircle, Clock, XCircle, 
//   Package, AlertCircle, Plus 
// } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';

// // Admin/HR/Hiring Manager Dashboard
// const AdminHRDashboard = memo(() => {
//   const navigate = useNavigate();

//   const openJobs = [
//     { id: 1, title: 'Senior Full Stack Developer', department: 'Engineering', experience: '5-7 years', status: 'open', referrals: 12, posted: '2024-12-15' },
//     { id: 2, title: 'DevOps Engineer', department: 'Engineering', experience: '3-5 years', status: 'open', referrals: 8, posted: '2024-12-18' },
//     { id: 3, title: 'Product Manager', department: 'Product', experience: '4-6 years', status: 'open', referrals: 15, posted: '2024-12-10' },
//     { id: 4, title: 'UI/UX Designer', department: 'Design', experience: '2-4 years', status: 'open', referrals: 6, posted: '2024-12-20' },
//     { id: 5, title: 'Data Analyst', department: 'Analytics', experience: '2-3 years', status: 'open', referrals: 9, posted: '2024-12-12' },
//     { id: 6, title: 'Backend Developer', department: 'Engineering', experience: '3-5 years', status: 'open', referrals: 11, posted: '2024-12-16' },
//   ];

//   return (
//     <div className="space-y-5">
//       {/* Top 3 Cards Row */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
//         {/* Card 1: Circular Progress Chart */}
//         <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
//           <h3 className="text-sm font-semibold text-gray-900 mb-4">Referral Status</h3>
          
//           {/* Thin Circular Progress */}
//           <div className="flex items-center justify-center mb-4">
//             <div className="relative">
//               <svg width="120" height="120" viewBox="0 0 120 120">
//                 <circle 
//                   cx="60" cy="60" r="50" 
//                   fill="none" 
//                   stroke="#f3f4f6" 
//                   strokeWidth="6"
//                 />
//                 <circle 
//                   cx="60" cy="60" r="50" 
//                   fill="none" 
//                   stroke="rgb(0, 163, 97)" 
//                   strokeWidth="6"
//                   strokeDasharray="314"
//                   strokeDashoffset="94"
//                   transform="rotate(-90 60 60)"
//                   strokeLinecap="round"
//                 />
//               </svg>
//               <div className="absolute inset-0 flex flex-col items-center justify-center">
//                 <span className="text-3xl font-bold text-gray-900">48</span>
//                 <span className="text-sm text-gray-500">Total</span>
//               </div>
//             </div>
//           </div>
          
//           <div className="space-y-2">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-2">
//                 <div className="h-2 w-2 rounded-full" style={{backgroundColor: 'rgb(0, 163, 97)'}}></div>
//                 <span className="text-sm text-gray-600">Active</span>
//               </div>
//               <span className="text-sm font-semibold text-gray-900">35 (73%)</span>
//             </div>
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-2">
//                 <div className="h-2 w-2 rounded-full bg-gray-300"></div>
//                 <span className="text-sm text-gray-600">Completed</span>
//               </div>
//               <span className="text-sm font-semibold text-gray-900">13 (27%)</span>
//             </div>
//           </div>
//         </div>

//         {/* Card 2: Recent Activities */}
//         <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all overflow-hidden">
//           <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Activity</h3>
          
//           <div className="space-y-3 overflow-y-auto" style={{maxHeight: '180px'}}>
//             <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
//               <div className="h-9 w-9 bg-blue-50 flex items-center justify-center flex-shrink-0">
//                 <Users className="h-4 w-4 text-blue-600" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 truncate">New referral submitted</p>
//                 <p className="text-xs text-gray-500">John Doe • 5 min ago</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
//               <div className="h-9 w-9 bg-green-50 flex items-center justify-center flex-shrink-0">
//                 <CheckCircle className="h-4 w-4 text-green-600" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 truncate">Candidate shortlisted</p>
//                 <p className="text-xs text-gray-500">Jane Smith • 1 hour ago</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="h-9 w-9 bg-purple-50 flex items-center justify-center flex-shrink-0">
//                 <Briefcase className="h-4 w-4 text-purple-600" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 truncate">New job posted</p>
//                 <p className="text-xs text-gray-500">Full Stack Dev • 3 hours ago</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Card 3: Quick Stats */}
//         <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
//           <h3 className="text-sm font-semibold text-gray-900 mb-4">Overview</h3>
          
//           <div className="space-y-3">
//             <div className="flex items-center justify-between p-3 bg-green-50">
//               <div className="flex items-center gap-2">
//                 <CheckCircle className="h-4 w-4 text-green-600" />
//                 <span className="text-sm text-gray-700">Open Positions</span>
//               </div>
//               <span className="text-xl font-bold text-gray-900">12</span>
//             </div>

//             <div className="flex items-center justify-between p-3 bg-blue-50">
//               <div className="flex items-center gap-2">
//                 <Users className="h-4 w-4 text-blue-600" />
//                 <span className="text-sm text-gray-700">This Month</span>
//               </div>
//               <span className="text-xl font-bold text-gray-900">+15</span>
//             </div>

//             <div className="flex items-center justify-between p-3 bg-amber-50">
//               <div className="flex items-center gap-2">
//                 <Clock className="h-4 w-4 text-amber-600" />
//                 <span className="text-sm text-gray-700">Pending Review</span>
//               </div>
//               <span className="text-xl font-bold text-gray-900">17</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Open Positions Table */}
//       <div className="bg-white shadow-sm border border-gray-200">
//         <div className="p-5 border-b border-gray-200 flex items-center justify-between">
//           <div>
//             <h2 className="text-base font-semibold text-gray-900">Open Positions</h2>
//             <p className="text-sm text-gray-500 mt-1">Active job postings accepting referrals</p>
//           </div>
//           <button
//             onClick={() => navigate('/jobs/create')}
//             className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors"
//             style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//             onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)'}
//             onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)'}
//           >
//             <Plus className="h-4 w-4" />
//             New Job
//           </button>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50 border-b border-gray-200">
//               <tr>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Position</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Department</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Experience</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Referrals</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Posted</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Action</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {openJobs.map((job) => (
//                 <tr key={job.id} className="hover:bg-gray-50 transition-colors">
//                   <td className="px-5 py-4">
//                     <div className="flex items-center gap-2">
//                       <Briefcase className="h-4 w-4 text-gray-400" />
//                       <span className="text-sm text-gray-900">{job.title}</span>
//                     </div>
//                   </td>
//                   <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.department}</span></td>
//                   <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.experience}</span></td>
//                   <td className="px-5 py-4"><span className="text-sm font-medium text-gray-900">{job.referrals}</span></td>
//                   <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.posted}</span></td>
//                   <td className="px-5 py-4">
//                     <span className="inline-flex px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Open</span>
//                   </td>
//                   <td className="px-5 py-4">
//                     <button 
//                       onClick={() => navigate(`/jobs/${job.id}`)} 
//                       className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
//                     >
//                       view details
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
//           <p className="text-sm text-gray-600">Showing {openJobs.length} of {openJobs.length} positions</p>
//           <button 
//             onClick={() => navigate('/jobs')} 
//             className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
//           >
//             view all
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// });

// // Employee Dashboard
// const EmployeeDashboard = memo(() => {
//   const navigate = useNavigate();

//   const myReferrals = [
//     { id: 1, candidateName: 'John Smith', jobTitle: 'Senior Full Stack Developer', status: 'shortlisted', submittedDate: '2024-12-20', lastUpdate: '2024-12-26' },
//     { id: 2, candidateName: 'Sarah Johnson', jobTitle: 'DevOps Engineer', status: 'under_review', submittedDate: '2024-12-18', lastUpdate: '2024-12-22' },
//     { id: 3, candidateName: 'Michael Brown', jobTitle: 'Product Manager', status: 'submitted', submittedDate: '2024-12-15', lastUpdate: '2024-12-15' },
//     { id: 4, candidateName: 'Emily Davis', jobTitle: 'UI/UX Designer', status: 'selected', submittedDate: '2024-12-10', lastUpdate: '2024-12-25' },
//     { id: 5, candidateName: 'Robert Wilson', jobTitle: 'Backend Developer', status: 'submitted', submittedDate: '2024-12-22', lastUpdate: '2024-12-22' },
//   ];

//   const getStatusBadge = (status: string) => {
//     const statusConfig = {
//       submitted: { label: 'Submitted', class: 'bg-blue-100 text-blue-800' },
//       under_review: { label: 'Under Review', class: 'bg-amber-100 text-amber-800' },
//       shortlisted: { label: 'Shortlisted', class: 'bg-purple-100 text-purple-800' },
//       selected: { label: 'Selected', class: 'bg-green-100 text-green-800' },
//       rejected: { label: 'Rejected', class: 'bg-red-100 text-red-800' },
//     };
//     const config = statusConfig[status as keyof typeof statusConfig];
//     return <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${config.class}`}>{config.label}</span>;
//   };

//   return (
//     <div className="space-y-5">
//       {/* Top 3 Cards */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
//         {/* Card 1: Circular Progress */}
//         <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
//           <h3 className="text-sm font-semibold text-gray-900 mb-4">My Success Rate</h3>
          
//           <div className="flex items-center justify-center mb-4">
//             <div className="relative">
//               <svg width="120" height="120" viewBox="0 0 120 120">
//                 <circle cx="60" cy="60" r="50" fill="none" stroke="#f3f4f6" strokeWidth="6"/>
//                 <circle 
//                   cx="60" cy="60" r="50" 
//                   fill="none" 
//                   stroke="rgb(0, 163, 97)" 
//                   strokeWidth="6"
//                   strokeDasharray="314"
//                   strokeDashoffset="270"
//                   transform="rotate(-90 60 60)"
//                   strokeLinecap="round"
//                 />
//               </svg>
//               <div className="absolute inset-0 flex flex-col items-center justify-center">
//                 <span className="text-3xl font-bold" style={{color: 'rgb(0, 163, 97)'}}>14%</span>
//                 <span className="text-sm text-gray-500">Success</span>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-2 gap-3">
//             <div className="text-center p-2 bg-blue-50">
//               <p className="text-xl font-bold text-gray-900">5</p>
//               <p className="text-xs text-gray-600">Active</p>
//             </div>
//             <div className="text-center p-2 bg-green-50">
//               <p className="text-xl font-bold text-gray-900">1</p>
//               <p className="text-xs text-gray-600">Selected</p>
//             </div>
//           </div>
//         </div>

//         {/* Card 2: Updates */}
//         <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all overflow-hidden">
//           <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Updates</h3>
          
//           <div className="space-y-3 overflow-y-auto" style={{maxHeight: '180px'}}>
//             <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
//               <div className="h-9 w-9 bg-purple-50 flex items-center justify-center flex-shrink-0">
//                 <CheckCircle className="h-4 w-4 text-purple-600" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 truncate">Shortlisted</p>
//                 <p className="text-xs text-gray-500">John Smith • Today</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
//               <div className="h-9 w-9 bg-amber-50 flex items-center justify-center flex-shrink-0">
//                 <Clock className="h-4 w-4 text-amber-600" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 truncate">Under Review</p>
//                 <p className="text-xs text-gray-500">Sarah • 2 days ago</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="h-9 w-9 bg-blue-50 flex items-center justify-center flex-shrink-0">
//                 <Users className="h-4 w-4 text-blue-600" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 truncate">Submitted</p>
//                 <p className="text-xs text-gray-500">Robert • 6 days ago</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Card 3: Summary */}
//         <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
//           <h3 className="text-sm font-semibold text-gray-900 mb-4">Quick Summary</h3>
          
//           <div className="space-y-3">
//             <div className="flex items-center justify-between p-3 bg-blue-50">
//               <span className="text-sm text-gray-700">Total Referrals</span>
//               <span className="text-xl font-bold text-gray-900">7</span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-green-50">
//               <span className="text-sm text-gray-700">Successful</span>
//               <span className="text-xl font-bold text-gray-900">1</span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-purple-50">
//               <span className="text-sm text-gray-700">In Progress</span>
//               <span className="text-xl font-bold text-gray-900">5</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* My Referrals Table */}
//       <div className="bg-white shadow-sm border border-gray-200">
//         <div className="p-5 border-b border-gray-200 flex items-center justify-between">
//           <div>
//             <h2 className="text-base font-semibold text-gray-900">My Referrals</h2>
//             <p className="text-sm text-gray-500 mt-1">Track your candidate referrals and their status</p>
//           </div>
//           <button
//             onClick={() => navigate('/referrals/create')}
//             className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors"
//             style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//             onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)'}
//             onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)'}
//           >
//             <Plus className="h-4 w-4" />
//             New Referral
//           </button>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50 border-b border-gray-200">
//               <tr>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Candidate</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Position</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Submitted</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Last Update</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Action</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {myReferrals.map((ref) => (
//                 <tr key={ref.id} className="hover:bg-gray-50 transition-colors">
//                   <td className="px-5 py-4"><span className="text-sm text-gray-900">{ref.candidateName}</span></td>
//                   <td className="px-5 py-4"><span className="text-sm text-gray-600">{ref.jobTitle}</span></td>
//                   <td className="px-5 py-4">{getStatusBadge(ref.status)}</td>
//                   <td className="px-5 py-4"><span className="text-sm text-gray-600">{ref.submittedDate}</span></td>
//                   <td className="px-5 py-4"><span className="text-sm text-gray-600">{ref.lastUpdate}</span></td>
//                   <td className="px-5 py-4">
//                     <button 
//                       onClick={() => navigate(`/referrals/${ref.id}`)} 
//                       className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
//                     >
//                       view details
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
//           <p className="text-sm text-gray-600">Showing {myReferrals.length} of {myReferrals.length} referrals</p>
//           <button 
//             onClick={() => navigate('/referrals')} 
//             className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
//           >
//             view all
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// });

// // Inventory Dashboard
// const InventoryDashboard = memo(() => {
//   const navigate = useNavigate();

//   const assets = [
//     { id: 1, serialNumber: 'LPT-2024-0145', category: 'Laptop', model: 'MacBook Pro 16"', assignee: 'John Smith', department: 'Engineering', status: 'assigned' },
//     { id: 2, serialNumber: 'LPT-2024-0146', category: 'Laptop', model: 'Dell XPS 15', assignee: 'Sarah Johnson', department: 'Marketing', status: 'assigned' },
//     { id: 3, serialNumber: 'LPT-2024-0147', category: 'Laptop', model: 'MacBook Pro 14"', assignee: null, department: null, status: 'available' },
//     { id: 4, serialNumber: 'MON-2024-0089', category: 'Monitor', model: 'Dell UltraSharp 27"', assignee: 'Michael Brown', department: 'Design', status: 'assigned' },
//     { id: 5, serialNumber: 'LPT-2024-0148', category: 'Laptop', model: 'ThinkPad X1', assignee: null, department: null, status: 'under_repair' },
//     { id: 6, serialNumber: 'KEY-2024-0234', category: 'Keyboard', model: 'Logitech MX Keys', assignee: null, department: null, status: 'available' },
//   ];

//   const getStatusBadge = (status: string) => {
//     const statusConfig = {
//       available: { label: 'Available', class: 'bg-green-100 text-green-800' },
//       assigned: { label: 'Assigned', class: 'bg-blue-100 text-blue-800' },
//       under_repair: { label: 'Under Repair', class: 'bg-amber-100 text-amber-800' },
//       retired: { label: 'Retired', class: 'bg-gray-100 text-gray-800' },
//     };
//     const config = statusConfig[status as keyof typeof statusConfig];
//     return <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${config.class}`}>{config.label}</span>;
//   };

//   return (
//     <div className="space-y-5">
//       {/* Top 3 Cards */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
//         {/* Card 1: Circular Chart */}
//         <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
//           <h3 className="text-sm font-semibold text-gray-900 mb-4">Asset Distribution</h3>
          
//           <div className="flex items-center justify-center mb-4">
//             <div className="relative">
//               <svg width="120" height="120" viewBox="0 0 120 120">
//                 <circle cx="60" cy="60" r="50" fill="none" stroke="#f3f4f6" strokeWidth="6"/>
//                 <circle 
//                   cx="60" cy="60" r="50" 
//                   fill="none" 
//                   stroke="rgb(0, 163, 97)" 
//                   strokeWidth="6"
//                   strokeDasharray="314"
//                   strokeDashoffset="188"
//                   transform="rotate(-90 60 60)"
//                   strokeLinecap="round"
//                 />
//               </svg>
//               <div className="absolute inset-0 flex flex-col items-center justify-center">
//                 <span className="text-3xl font-bold text-gray-900">150</span>
//                 <span className="text-sm text-gray-500">Total</span>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-2 gap-2">
//             <div className="text-center p-2 bg-green-50">
//               <p className="text-lg font-bold text-gray-900">60</p>
//               <p className="text-xs text-gray-600">Available</p>
//             </div>
//             <div className="text-center p-2 bg-blue-50">
//               <p className="text-lg font-bold text-gray-900">75</p>
//               <p className="text-xs text-gray-600">Assigned</p>
//             </div>
//           </div>
//         </div>

//         {/* Card 2: Activity */}
//         <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all overflow-hidden">
//           <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Activity</h3>
          
//           <div className="space-y-3 overflow-y-auto" style={{maxHeight: '180px'}}>
//             <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
//               <div className="h-9 w-9 bg-green-50 flex items-center justify-center flex-shrink-0">
//                 <CheckCircle className="h-4 w-4 text-green-600" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 truncate">Asset Assigned</p>
//                 <p className="text-xs text-gray-500">MacBook • 2 hours ago</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
//               <div className="h-9 w-9 bg-blue-50 flex items-center justify-center flex-shrink-0">
//                 <Package className="h-4 w-4 text-blue-600" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 truncate">Asset Returned</p>
//                 <p className="text-xs text-gray-500">Monitor • 5 hours ago</p>
//               </div>
//             </div>

//             <div className="flex items-center gap-3">
//               <div className="h-9 w-9 bg-amber-50 flex items-center justify-center flex-shrink-0">
//                 <AlertCircle className="h-4 w-4 text-amber-600" />
//               </div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-medium text-gray-900 truncate">Sent for Repair</p>
//                 <p className="text-xs text-gray-500">Laptop • 1 day ago</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Card 3: Categories */}
//         <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
//           <h3 className="text-sm font-semibold text-gray-900 mb-4">By Category</h3>
          
//           <div className="space-y-3">
//             <div className="flex items-center justify-between p-3 bg-blue-50">
//               <span className="text-sm text-gray-700">Laptops</span>
//               <span className="text-xl font-bold text-gray-900">60</span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-purple-50">
//               <span className="text-sm text-gray-700">Monitors</span>
//               <span className="text-xl font-bold text-gray-900">45</span>
//             </div>
//             <div className="flex items-center justify-between p-3 bg-green-50">
//               <span className="text-sm text-gray-700">Accessories</span>
//               <span className="text-xl font-bold text-gray-900">45</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Assets Table */}
//       <div className="bg-white shadow-sm border border-gray-200">
//         <div className="p-5 border-b border-gray-200 flex items-center justify-between">
//           <div>
//             <h2 className="text-base font-semibold text-gray-900">Asset Inventory</h2>
//             <p className="text-sm text-gray-500 mt-1">Manage and track all company assets</p>
//           </div>
//           <button
//             onClick={() => navigate('/inventory/create')}
//             className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors"
//             style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//             onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)'}
//             onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)'}
//           >
//             <Plus className="h-4 w-4" />
//             Add Asset
//           </button>
//         </div>

//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-gray-50 border-b border-gray-200">
//               <tr>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Serial Number</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Category</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Model</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Assigned To</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Department</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
//                 <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Action</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-200">
//               {assets.map((asset) => (
//                 <tr key={asset.id} className="hover:bg-gray-50 transition-colors">
//                   <td className="px-5 py-4"><span className="text-sm text-gray-900 font-mono">{asset.serialNumber}</span></td>
//                   <td className="px-5 py-4"><span className="text-sm text-gray-600">{asset.category}</span></td>
//                   <td className="px-5 py-4"><span className="text-sm text-gray-600">{asset.model}</span></td>
//                   <td className="px-5 py-4">
//                     {asset.assignee ? <span className="text-sm text-gray-900">{asset.assignee}</span> : <span className="text-sm text-gray-400">—</span>}
//                   </td>
//                   <td className="px-5 py-4">
//                     {asset.department ? <span className="text-sm text-gray-600">{asset.department}</span> : <span className="text-sm text-gray-400">—</span>}
//                   </td>
//                   <td className="px-5 py-4">{getStatusBadge(asset.status)}</td>
//                   <td className="px-5 py-4">
//                     <button 
//                       onClick={() => navigate(`/inventory/${asset.id}`)} 
//                       className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
//                     >
//                       view
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
//           <p className="text-sm text-gray-600">Showing {assets.length} of 150 assets</p>
//           <button 
//             onClick={() => navigate('/inventory')} 
//             className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
//           >
//             view all
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// });

// // Main Dashboard
// const Dashboard = memo(() => {
//   const { user } = useAuthStore();

//   const dashboardContent = useMemo(() => {
//     if (user?.role === 'admin' || user?.role === 'hr' || user?.role === 'hiring_manager') {
//       return <AdminHRDashboard />;
//     } else if (user?.role === 'inventory_manager') {
//       return <InventoryDashboard />;
//     } else {
//       return <EmployeeDashboard />;
//     }
//   }, [user?.role]);

//   return <div>{dashboardContent}</div>;
// });

// Dashboard.displayName = 'Dashboard';
// AdminHRDashboard.displayName = 'AdminHRDashboard';
// EmployeeDashboard.displayName = 'EmployeeDashboard';
// InventoryDashboard.displayName = 'InventoryDashboard';

// export default Dashboard;
import { memo, useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Briefcase, Users, CheckCircle, Clock, XCircle, 
  Package, AlertCircle, Plus 
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const API_BASE_URL = 'http://localhost:8000/api';

// Admin/HR/Hiring Manager Dashboard
const AdminHRDashboard = memo(() => {
  const navigate = useNavigate();
  const [openJobs, setOpenJobs] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalReferrals: 0,
    activeReferrals: 0,
    completedReferrals: 0,
    openPositions: 0,
    thisMonthReferrals: 0,
    pendingReview: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch jobs
      const jobsResponse = await fetch(`${API_BASE_URL}/jobs`, {
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      });
      
      if (jobsResponse.ok) {
        const jobs = await jobsResponse.json();
        const openJobsData = jobs.filter((j: any) => j.status === 'open').slice(0, 6);
        setOpenJobs(openJobsData);
        
        // Fetch referrals for stats
        try {
          const referralsResponse = await fetch(`${API_BASE_URL}/referrals`, {
            headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
          });
          
          if (referralsResponse.ok) {
            const referrals = await referralsResponse.json();
            const now = new Date();
            const thisMonth = referrals.filter((r: any) => {
              const submitDate = new Date(r.submitted_at);
              return submitDate.getMonth() === now.getMonth() && submitDate.getFullYear() === now.getFullYear();
            });
            
            setStats({
              totalReferrals: referrals.length,
              activeReferrals: referrals.filter((r: any) => 
                ['submitted', 'under_review', 'shortlisted'].includes(r.status)
              ).length,
              completedReferrals: referrals.filter((r: any) => 
                ['selected', 'rejected'].includes(r.status)
              ).length,
              openPositions: jobs.filter((j: any) => j.status === 'open').length,
              thisMonthReferrals: thisMonth.length,
              pendingReview: referrals.filter((r: any) => 
                ['submitted', 'under_review'].includes(r.status)
              ).length,
            });
          }
        } catch (err) {
          console.log('Referrals not available');
        }
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  const activePercentage = stats.totalReferrals > 0 
    ? Math.round((stats.activeReferrals / stats.totalReferrals) * 100) 
    : 0;
  const completedPercentage = stats.totalReferrals > 0 
    ? Math.round((stats.completedReferrals / stats.totalReferrals) * 100) 
    : 0;
  const strokeOffset = 314 - (314 * activePercentage / 100);

  return (
    <div className="space-y-5">
      {/* Top 3 Cards Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card 1: Circular Progress Chart */}
        <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Referral Status</h3>
          
          {/* Thin Circular Progress */}
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle 
                  cx="60" cy="60" r="50" 
                  fill="none" 
                  stroke="#f3f4f6" 
                  strokeWidth="6"
                />
                <circle 
                  cx="60" cy="60" r="50" 
                  fill="none" 
                  stroke="rgb(0, 163, 97)" 
                  strokeWidth="6"
                  strokeDasharray="314"
                  strokeDashoffset={strokeOffset}
                  transform="rotate(-90 60 60)"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-900">{stats.totalReferrals}</span>
                <span className="text-sm text-gray-500">Total</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full" style={{backgroundColor: 'rgb(0, 163, 97)'}}></div>
                <span className="text-sm text-gray-600">Active</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{stats.activeReferrals} ({activePercentage}%)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-gray-300"></div>
                <span className="text-sm text-gray-600">Completed</span>
              </div>
              <span className="text-sm font-semibold text-gray-900">{stats.completedReferrals} ({completedPercentage}%)</span>
            </div>
          </div>
        </div>

        {/* Card 2: Recent Activities */}
        <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all overflow-hidden">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Activity</h3>
          
          <div className="space-y-3 overflow-y-auto" style={{maxHeight: '180px'}}>
            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
              <div className="h-9 w-9 bg-blue-50 flex items-center justify-center flex-shrink-0">
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">New referral submitted</p>
                <p className="text-xs text-gray-500">Recent activity</p>
              </div>
            </div>

            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
              <div className="h-9 w-9 bg-green-50 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Candidate shortlisted</p>
                <p className="text-xs text-gray-500">Recent update</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-purple-50 flex items-center justify-center flex-shrink-0">
                <Briefcase className="h-4 w-4 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">New job posted</p>
                <p className="text-xs text-gray-500">Recent post</p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Quick Stats */}
        <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Overview</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm text-gray-700">Open Positions</span>
              </div>
              <span className="text-xl font-bold text-gray-900">{stats.openPositions}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-gray-700">This Month</span>
              </div>
              <span className="text-xl font-bold text-gray-900">+{stats.thisMonthReferrals}</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-amber-50">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-600" />
                <span className="text-sm text-gray-700">Pending Review</span>
              </div>
              <span className="text-xl font-bold text-gray-900">{stats.pendingReview}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Open Positions Table */}
      <div className="bg-white shadow-sm border border-gray-200">
        <div className="p-5 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-gray-900">Open Positions</h2>
            <p className="text-sm text-gray-500 mt-1">Active job postings accepting referrals</p>
          </div>
          <button
            onClick={() => navigate('/jobs/create')}
            className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors"
            style={{ backgroundColor: 'rgb(0, 163, 97)' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)'}
          >
            <Plus className="h-4 w-4" />
            New Job
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Position</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Department</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Experience</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Referrals</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Posted</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {openJobs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-sm text-gray-500">
                    No open positions available
                  </td>
                </tr>
              ) : (
                openJobs.map((job) => (
                  <tr key={job.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Briefcase className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-900">{job.title || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.department || 'N/A'}</span></td>
                    <td className="px-5 py-4"><span className="text-sm text-gray-600">{job.experience_required || 'N/A'}</span></td>
                    <td className="px-5 py-4"><span className="text-sm font-medium text-gray-900">{job.referral_count || 0}</span></td>
                    <td className="px-5 py-4">
                      <span className="text-sm text-gray-600">
                        {job.created_at ? new Date(job.created_at).toLocaleDateString() : 'N/A'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">Open</span>
                    </td>
                    <td className="px-5 py-4">
                      <button 
                        onClick={() => navigate(`/jobs/${job.id}`)} 
                        className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        view details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
          <p className="text-sm text-gray-600">Showing {openJobs.length} of {openJobs.length} positions</p>
          <button 
            onClick={() => navigate('/jobs')} 
            className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
          >
            view all
          </button>
        </div>
      </div>
    </div>
  );
});

// Employee Dashboard
const EmployeeDashboard = memo(() => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [myReferrals, setMyReferrals] = useState<any[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    successful: 0,
    inProgress: 0,
  });

  useEffect(() => {
    fetchMyReferrals();
  }, []);

  const fetchMyReferrals = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/referrals/my-referrals`, {
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      });
      
      if (response.ok) {
        const referrals = await response.json();
        setMyReferrals(referrals.slice(0, 5));
        
        setStats({
          total: referrals.length,
          active: referrals.filter((r: any) => 
            ['submitted', 'under_review', 'shortlisted'].includes(r.status)
          ).length,
          successful: referrals.filter((r: any) => r.status === 'selected').length,
          inProgress: referrals.filter((r: any) => 
            ['submitted', 'under_review', 'shortlisted'].includes(r.status)
          ).length,
        });
      }
    } catch (err) {
      console.error('Error fetching referrals:', err);
    }
  };

  const successRate = stats.total > 0 ? Math.round((stats.successful / stats.total) * 100) : 0;
  const strokeOffset = 314 - (314 * successRate / 100);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      submitted: { label: 'Submitted', class: 'bg-blue-100 text-blue-800' },
      under_review: { label: 'Under Review', class: 'bg-amber-100 text-amber-800' },
      shortlisted: { label: 'Shortlisted', class: 'bg-purple-100 text-purple-800' },
      selected: { label: 'Selected', class: 'bg-green-100 text-green-800' },
      rejected: { label: 'Rejected', class: 'bg-red-100 text-red-800' },
    };
    const config = statusConfig[status as keyof typeof statusConfig] || { label: status, class: 'bg-gray-100 text-gray-800' };
    return <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${config.class}`}>{config.label}</span>;
  };

  return (
    <div className="space-y-5">
      {/* Top 3 Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card 1: Circular Progress */}
        <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">My Success Rate</h3>
          
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#f3f4f6" strokeWidth="6"/>
                <circle 
                  cx="60" cy="60" r="50" 
                  fill="none" 
                  stroke="rgb(0, 163, 97)" 
                  strokeWidth="6"
                  strokeDasharray="314"
                  strokeDashoffset={strokeOffset}
                  transform="rotate(-90 60 60)"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold" style={{color: 'rgb(0, 163, 97)'}}>{successRate}%</span>
                <span className="text-sm text-gray-500">Success</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-2 bg-blue-50">
              <p className="text-xl font-bold text-gray-900">{stats.active}</p>
              <p className="text-xs text-gray-600">Active</p>
            </div>
            <div className="text-center p-2 bg-green-50">
              <p className="text-xl font-bold text-gray-900">{stats.successful}</p>
              <p className="text-xs text-gray-600">Selected</p>
            </div>
          </div>
        </div>

        {/* Card 2: Updates */}
        <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all overflow-hidden">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Updates</h3>
          
          <div className="space-y-3 overflow-y-auto" style={{maxHeight: '180px'}}>
            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
              <div className="h-9 w-9 bg-purple-50 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-4 w-4 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Shortlisted</p>
                <p className="text-xs text-gray-500">Recent update</p>
              </div>
            </div>

            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
              <div className="h-9 w-9 bg-amber-50 flex items-center justify-center flex-shrink-0">
                <Clock className="h-4 w-4 text-amber-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Under Review</p>
                <p className="text-xs text-gray-500">Status update</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-blue-50 flex items-center justify-center flex-shrink-0">
                <Users className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Submitted</p>
                <p className="text-xs text-gray-500">New referral</p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Summary */}
        <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Quick Summary</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50">
              <span className="text-sm text-gray-700">Total Referrals</span>
              <span className="text-xl font-bold text-gray-900">{stats.total}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50">
              <span className="text-sm text-gray-700">Successful</span>
              <span className="text-xl font-bold text-gray-900">{stats.successful}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50">
              <span className="text-sm text-gray-700">In Progress</span>
              <span className="text-xl font-bold text-gray-900">{stats.inProgress}</span>
            </div>
          </div>
        </div>
      </div>

      {/* My Referrals Table */}
      <div className="bg-white shadow-sm border border-gray-200">
        <div className="p-5 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-gray-900">My Referrals</h2>
            <p className="text-sm text-gray-500 mt-1">Track your candidate referrals and their status</p>
          </div>
          <button
            onClick={() => navigate('/referrals/create')}
            className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors"
            style={{ backgroundColor: 'rgb(0, 163, 97)' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)'}
          >
            <Plus className="h-4 w-4" />
            New Referral
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Candidate</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Position</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Submitted</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Last Update</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {myReferrals.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-sm text-gray-500">
                    No referrals yet
                  </td>
                </tr>
              ) : (
                myReferrals.map((ref) => (
                  <tr key={ref.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4"><span className="text-sm text-gray-900">{ref.candidate_name || 'N/A'}</span></td>
                    <td className="px-5 py-4"><span className="text-sm text-gray-600">{ref.job_title || 'N/A'}</span></td>
                    <td className="px-5 py-4">{getStatusBadge(ref.status)}</td>
                    <td className="px-5 py-4">
                      <span className="text-sm text-gray-600">
                        {ref.submitted_at ? new Date(ref.submitted_at).toLocaleDateString() : 'N/A'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-sm text-gray-600">
                        {ref.updated_at ? new Date(ref.updated_at).toLocaleDateString() : 'N/A'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button 
                        onClick={() => navigate(`/referrals/${ref.id}`)} 
                        className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        view details
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
          <p className="text-sm text-gray-600">Showing {myReferrals.length} of {myReferrals.length} referrals</p>
          <button 
            onClick={() => navigate('/referrals')} 
            className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
          >
            view all
          </button>
        </div>
      </div>
    </div>
  );
});

// Inventory Dashboard
const InventoryDashboard = memo(() => {
  const navigate = useNavigate();
  const [assets, setAssets] = useState<any[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    available: 0,
    assigned: 0,
    laptops: 0,
    monitors: 0,
    accessories: 0,
  });

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/assets`, {
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
      });
      
      if (response.ok) {
        const allAssets = await response.json();
        setAssets(allAssets.slice(0, 6));
        
        setStats({
          total: allAssets.length,
          available: allAssets.filter((a: any) => a.status === 'available').length,
          assigned: allAssets.filter((a: any) => a.status === 'assigned').length,
          laptops: allAssets.filter((a: any) => a.category?.toLowerCase() === 'laptop').length,
          monitors: allAssets.filter((a: any) => a.category?.toLowerCase() === 'monitor').length,
          accessories: allAssets.filter((a: any) => 
            !['laptop', 'monitor'].includes(a.category?.toLowerCase())
          ).length,
        });
      }
    } catch (err) {
      console.error('Error fetching assets:', err);
    }
  };

  const assignedPercentage = stats.total > 0 ? Math.round((stats.assigned / stats.total) * 100) : 0;
  const strokeOffset = 314 - (314 * assignedPercentage / 100);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      available: { label: 'Available', class: 'bg-green-100 text-green-800' },
      assigned: { label: 'Assigned', class: 'bg-blue-100 text-blue-800' },
      under_repair: { label: 'Under Repair', class: 'bg-amber-100 text-amber-800' },
      retired: { label: 'Retired', class: 'bg-gray-100 text-gray-800' },
    };
    const config = statusConfig[status as keyof typeof statusConfig] || { label: status, class: 'bg-gray-100 text-gray-800' };
    return <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${config.class}`}>{config.label}</span>;
  };

  return (
    <div className="space-y-5">
      {/* Top 3 Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card 1: Circular Chart */}
        <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Asset Distribution</h3>
          
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#f3f4f6" strokeWidth="6"/>
                <circle 
                  cx="60" cy="60" r="50" 
                  fill="none" 
                  stroke="rgb(0, 163, 97)" 
                  strokeWidth="6"
                  strokeDasharray="314"
                  strokeDashoffset={strokeOffset}
                  transform="rotate(-90 60 60)"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-gray-900">{stats.total}</span>
                <span className="text-sm text-gray-500">Total</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="text-center p-2 bg-green-50">
              <p className="text-lg font-bold text-gray-900">{stats.available}</p>
              <p className="text-xs text-gray-600">Available</p>
            </div>
            <div className="text-center p-2 bg-blue-50">
              <p className="text-lg font-bold text-gray-900">{stats.assigned}</p>
              <p className="text-xs text-gray-600">Assigned</p>
            </div>
          </div>
        </div>

        {/* Card 2: Activity */}
        <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all overflow-hidden">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Recent Activity</h3>
          
          <div className="space-y-3 overflow-y-auto" style={{maxHeight: '180px'}}>
            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
              <div className="h-9 w-9 bg-green-50 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="h-4 w-4 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Asset Assigned</p>
                <p className="text-xs text-gray-500">Recent activity</p>
              </div>
            </div>

            <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
              <div className="h-9 w-9 bg-blue-50 flex items-center justify-center flex-shrink-0">
                <Package className="h-4 w-4 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Asset Returned</p>
                <p className="text-xs text-gray-500">Recent return</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-9 w-9 bg-amber-50 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="h-4 w-4 text-amber-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">Sent for Repair</p>
                <p className="text-xs text-gray-500">Maintenance</p>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Categories */}
        <div className="bg-gradient-to-br from-white to-gray-50 shadow-sm border border-gray-200 p-5 h-[240px] hover:shadow-md transition-all">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">By Category</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-blue-50">
              <span className="text-sm text-gray-700">Laptops</span>
              <span className="text-xl font-bold text-gray-900">{stats.laptops}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50">
              <span className="text-sm text-gray-700">Monitors</span>
              <span className="text-xl font-bold text-gray-900">{stats.monitors}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50">
              <span className="text-sm text-gray-700">Accessories</span>
              <span className="text-xl font-bold text-gray-900">{stats.accessories}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Assets Table */}
      <div className="bg-white shadow-sm border border-gray-200">
        <div className="p-5 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-gray-900">Asset Inventory</h2>
            <p className="text-sm text-gray-500 mt-1">Manage and track all company assets</p>
          </div>
          <button
            onClick={() => navigate('/inventory/create')}
            className="flex items-center gap-2 px-4 py-2 text-sm text-white transition-colors"
            style={{ backgroundColor: 'rgb(0, 163, 97)' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)'}
          >
            <Plus className="h-4 w-4" />
            Add Asset
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Serial Number</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Category</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Model</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Assigned To</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Department</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {assets.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-sm text-gray-500">
                    No assets available
                  </td>
                </tr>
              ) : (
                assets.map((asset) => (
                  <tr key={asset.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4"><span className="text-sm text-gray-900 font-mono">{asset.serial_number || 'N/A'}</span></td>
                    <td className="px-5 py-4"><span className="text-sm text-gray-600">{asset.category || 'N/A'}</span></td>
                    <td className="px-5 py-4"><span className="text-sm text-gray-600">{asset.model || 'N/A'}</span></td>
                    <td className="px-5 py-4">
                      {asset.assigned_to_name ? <span className="text-sm text-gray-900">{asset.assigned_to_name}</span> : <span className="text-sm text-gray-400">—</span>}
                    </td>
                    <td className="px-5 py-4">
                      {asset.department ? <span className="text-sm text-gray-600">{asset.department}</span> : <span className="text-sm text-gray-400">—</span>}
                    </td>
                    <td className="px-5 py-4">{getStatusBadge(asset.status)}</td>
                    <td className="px-5 py-4">
                      <button 
                        onClick={() => navigate(`/inventory/${asset.id}`)} 
                        className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        view
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
          <p className="text-sm text-gray-600">Showing {assets.length} of {stats.total} assets</p>
          <button 
            onClick={() => navigate('/inventory')} 
            className="text-xs text-blue-600 hover:text-blue-800 hover:underline"
          >
            view all
          </button>
        </div>
      </div>
    </div>
  );
});

// Main Dashboard
const Dashboard = memo(() => {
  const { user } = useAuthStore();

  const dashboardContent = useMemo(() => {
    if (user?.role === 'admin' || user?.role === 'hr' || user?.role === 'hiring_manager') {
      return <AdminHRDashboard />;
    } else if (user?.role === 'inventory_manager') {
      return <InventoryDashboard />;
    } else {
      return <EmployeeDashboard />;
    }
  }, [user?.role]);

  return <div>{dashboardContent}</div>;
});

Dashboard.displayName = 'Dashboard';
AdminHRDashboard.displayName = 'AdminHRDashboard';
EmployeeDashboard.displayName = 'EmployeeDashboard';
InventoryDashboard.displayName = 'InventoryDashboard';

export default Dashboard;