// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Plus, Search, Filter, Eye, Edit, Trash2, Package, Laptop, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';
// import { useAuthStore } from '../../store/authStore';

// const API_BASE_URL = 'http://localhost:8000/api';

// const InventoryList = () => {
//   const navigate = useNavigate();
//   const { user } = useAuthStore();

//   const [assets, setAssets] = useState<any[]>([]);
//   const [filteredAssets, setFilteredAssets] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [categoryFilter, setCategoryFilter] = useState('all');
//   const [statusFilter, setStatusFilter] = useState('all');

//   useEffect(() => {
//     fetchAssets();
//   }, []);

//   useEffect(() => {
//     filterAssets();
//   }, [searchTerm, categoryFilter, statusFilter, assets]);

//   const fetchAssets = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/assets`, {
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (response.ok) {
//         const data = await response.json();
//         setAssets(data);
//         setFilteredAssets(data);
//       }
//     } catch (err) {
//       console.error('Error fetching assets:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filterAssets = () => {
//     let filtered = [...assets];

//     if (searchTerm) {
//       filtered = filtered.filter(asset =>
//         asset.serial_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         asset.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         asset.assigned_to_name?.toLowerCase().includes(searchTerm.toLowerCase())
//       );
//     }

//     if (categoryFilter !== 'all') {
//       filtered = filtered.filter(asset => asset.category === categoryFilter);
//     }

//     if (statusFilter !== 'all') {
//       filtered = filtered.filter(asset => asset.status === statusFilter);
//     }

//     setFilteredAssets(filtered);
//   };

//   const getStatusBadge = (status: string) => {
//     const statusConfig: any = {
//       available: { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle, label: 'AVAILABLE' },
//       assigned: { bg: 'bg-blue-100', text: 'text-blue-700', icon: Package, label: 'ASSIGNED' },
//       in_repair: { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: AlertCircle, label: 'IN REPAIR' },
//       retired: { bg: 'bg-gray-100', text: 'text-gray-700', icon: XCircle, label: 'RETIRED' },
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

//   const handleDelete = async (id: number) => {
//     if (!window.confirm('Are you sure you want to delete this asset?')) return;

//     try {
//       const token = localStorage.getItem('token');
//       const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
//         method: 'DELETE',
//         headers: {
//           'Authorization': `Bearer ${token}`,
//         },
//       });

//       if (response.ok) {
//         fetchAssets();
//       }
//     } catch (err) {
//       console.error('Error deleting asset:', err);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="space-y-5">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
//             <p className="text-sm text-gray-600 mt-1">Manage company assets and equipment</p>
//           </div>
//         </div>
//         <div className="flex items-center justify-center py-12">
//           <div className="animate-spin rounded-full h-8 w-8 border-b-2" style={{ borderColor: 'rgb(0, 163, 97)' }}></div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-5">
//       {/* Header */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
//           <p className="text-sm text-gray-600 mt-1">Manage company assets and equipment</p>
//         </div>
//         {(user?.role === 'admin' || user?.role === 'hr') && (
//           <button
//             onClick={() => navigate('/inventory/create')}
//             className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-colors"
//             style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//             onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgb(0, 143, 77)')}
//             onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgb(0, 163, 97)')}
//           >
//             <Plus className="h-4 w-4" />
//             Add Asset
//           </button>
//         )}
//       </div>

//       {/* Stats Bar */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         <div className="bg-white border border-gray-200 p-4">
//           <div className="text-2xl font-bold text-gray-900">{assets.length}</div>
//           <div className="text-sm text-gray-600 mt-1">Total Assets</div>
//         </div>
//         <div className="bg-white border border-gray-200 p-4">
//           <div className="text-2xl font-bold text-green-600">
//             {assets.filter(a => a.status === 'available').length}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">Available</div>
//         </div>
//         <div className="bg-white border border-gray-200 p-4">
//           <div className="text-2xl font-bold text-blue-600">
//             {assets.filter(a => a.status === 'assigned').length}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">Assigned</div>
//         </div>
//         <div className="bg-white border border-gray-200 p-4">
//           <div className="text-2xl font-bold text-yellow-600">
//             {assets.filter(a => a.status === 'in_repair').length}
//           </div>
//           <div className="text-sm text-gray-600 mt-1">In Repair</div>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="bg-white border border-gray-200 p-4">
//         <div className="flex flex-col md:flex-row gap-4">
//           {/* Search */}
//           <div className="flex-1">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search by serial number, category, or assignee..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//             </div>
//           </div>

//           {/* Category Filter */}
//           <div className="w-full md:w-48">
//             <div className="relative">
//               <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <select
//                 value={categoryFilter}
//                 onChange={(e) => setCategoryFilter(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none bg-white"
//               >
//                 <option value="all">All Categories</option>
//                 <option value="Laptop">Laptop</option>
//                 <option value="Monitor">Monitor</option>
//                 <option value="Keyboard">Keyboard</option>
//                 <option value="Mouse">Mouse</option>
//                 <option value="Headset">Headset</option>
//                 <option value="Phone">Phone</option>
//                 <option value="Charger">Charger</option>
//                 <option value="Other">Other</option>
//               </select>
//             </div>
//           </div>

//           {/* Status Filter */}
//           <div className="w-full md:w-48">
//             <div className="relative">
//               <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <select
//                 value={statusFilter}
//                 onChange={(e) => setStatusFilter(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none bg-white"
//               >
//                 <option value="all">All Status</option>
//                 <option value="available">Available</option>
//                 <option value="assigned">Assigned</option>
//                 <option value="in_repair">In Repair</option>
//                 <option value="retired">Retired</option>
//               </select>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Assets List */}
//       {filteredAssets.length === 0 ? (
//         <div className="bg-white border border-gray-200 p-12 text-center">
//           <Package className="h-12 w-12 mx-auto text-gray-300 mb-4" />
//           <h3 className="text-base font-semibold text-gray-900 mb-2">No assets found</h3>
//           <p className="text-sm text-gray-600 mb-6">
//             {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all'
//               ? 'Try adjusting your filters'
//               : 'Get started by adding your first asset'}
//           </p>
//           {!searchTerm && categoryFilter === 'all' && statusFilter === 'all' && (user?.role === 'admin' || user?.role === 'hr') && (
//             <button
//               onClick={() => navigate('/inventory/create')}
//               className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white"
//               style={{ backgroundColor: 'rgb(0, 163, 97)' }}
//             >
//               <Plus className="h-4 w-4" />
//               Add Asset
//             </button>
//           )}
//         </div>
//       ) : (
//         <div className="space-y-4">
//           {filteredAssets.map((asset) => (
//             <div
//               key={asset.id}
//               className="bg-white border border-gray-200 p-5 hover:border-gray-300 transition-colors"
//             >
//               <div className="flex items-start justify-between">
//                 <div className="flex-1">
//                   <div className="flex items-center gap-4 mb-3">
//                     <div className="flex items-center gap-2">
//                       <Laptop className="h-5 w-5 text-gray-400" />
//                       <h3 className="text-base font-semibold text-gray-900">
//                         {asset.category} - {asset.serial_number || 'N/A'}
//                       </h3>
//                     </div>
//                     {getStatusBadge(asset.status)}
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
//                     <div className="flex items-center gap-2 text-gray-600">
//                       <Package className="h-4 w-4 flex-shrink-0" />
//                       <span className="truncate">Model: {asset.model || 'N/A'}</span>
//                     </div>
//                     {asset.assigned_to_name && (
//                       <div className="flex items-center gap-2 text-gray-600">
//                         <CheckCircle className="h-4 w-4 flex-shrink-0" />
//                         <span className="truncate">Assigned to: {asset.assigned_to_name}</span>
//                       </div>
//                     )}
//                     {asset.purchase_date && (
//                       <div className="flex items-center gap-2 text-gray-600">
//                         <Clock className="h-4 w-4 flex-shrink-0" />
//                         <span>Purchased: {new Date(asset.purchase_date).toLocaleDateString()}</span>
//                       </div>
//                     )}
//                   </div>

//                   {asset.notes && (
//                     <p className="mt-3 text-sm text-gray-600 line-clamp-2">
//                       {asset.notes}
//                     </p>
//                   )}
//                 </div>

//                 <div className="flex items-center gap-2 ml-4">
//                   <button
//                     onClick={() => navigate(`/inventory/${asset.id}`)}
//                     className="p-2 text-gray-600 hover:text-green-600 hover:bg-green-50 transition-colors"
//                     title="View Details"
//                   >
//                     <Eye className="h-4 w-4" />
//                   </button>
//                   {(user?.role === 'admin' || user?.role === 'hr') && (
//                     <>
//                       <button
//                         onClick={() => navigate(`/inventory/${asset.id}/edit`)}
//                         className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
//                         title="Edit"
//                       >
//                         <Edit className="h-4 w-4" />
//                       </button>
//                       <button
//                         onClick={() => handleDelete(asset.id)}
//                         className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
//                         title="Delete"
//                       >
//                         <Trash2 className="h-4 w-4" />
//                       </button>
//                     </>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default InventoryList;
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Search, Filter, Eye, Edit, Trash2, Package, 
  Mail, Calendar, Monitor, Loader2
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

const API_BASE_URL = 'http://localhost:8000/api';

const InventoryList = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const [assets, setAssets] = useState<any[]>([]);
  const [filteredAssets, setFilteredAssets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => { fetchAssets(); }, []);
  useEffect(() => { filterAssets(); }, [searchTerm, categoryFilter, statusFilter, assets]);

  const fetchAssets = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/assets`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setAssets(data);
        setFilteredAssets(data);
      }
    } catch (err) {
      console.error('Error fetching assets:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterAssets = () => {
    let filtered = [...assets];
    if (searchTerm) {
      filtered = filtered.filter(asset =>
        asset.serial_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.model?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.current_assignee_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.mac_id?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(asset => asset.category === categoryFilter);
    }
    if (statusFilter !== 'all') {
      filtered = filtered.filter(asset => asset.status === statusFilter);
    }
    setFilteredAssets(filtered);
  };

  const getStatusStyle = (status: string) => {
    const styles: Record<string, { bg: string; text: string }> = {
      'In Use': { bg: 'bg-[#d5f5e3]', text: 'text-[rgb(0,128,77)]' },
      'InHouse': { bg: 'bg-[#e7f3ff]', text: 'text-[#0073bb]' },
      'Transit': { bg: 'bg-[#fff8e6]', text: 'text-[#b8860b]' },
      'Repair': { bg: 'bg-[#fff8e6]', text: 'text-[#d97706]' },
      'Damage': { bg: 'bg-[#fef2f2]', text: 'text-[#c0392b]' },
    };
    return styles[status] || styles['InHouse'];
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      'In Use': 'In Use',
      'InHouse': 'In House',
      'Transit': 'In Transit',
      'Repair': 'Under Repair',
      'Damage': 'Damaged',
    };
    return labels[status] || status;
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this asset?')) return;
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/assets/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) fetchAssets();
    } catch (err) {
      console.error('Error deleting asset:', err);
    }
  };

  const stats = {
    total: assets.length,
    inUse: assets.filter(a => a.status === 'In Use').length,
    inHouse: assets.filter(a => a.status === 'InHouse').length,
    repair: assets.filter(a => a.status === 'Repair').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 text-[rgb(0,128,77)] animate-spin" />
          <p className="text-sm text-[#545b64]">Loading inventory...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-8">
      {/* Header with Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="flex items-center gap-6">
          <h1 className="text-lg font-bold text-[#16191f]">Inventory Management</h1>
          <div className="hidden sm:flex items-center gap-4 text-sm border-l border-[#d5d5d5] pl-6">
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">Total:</span>
              <span className="font-bold text-[#16191f]">{stats.total}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">In Use:</span>
              <span className="font-bold text-[rgb(0,128,77)]">{stats.inUse}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">In House:</span>
              <span className="font-bold text-[#0073bb]">{stats.inHouse}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#545b64]">Under Repair:</span>
              <span className="font-bold text-[#d97706]">{stats.repair}</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => navigate('/inventory/create')}
          className="inline-flex items-center gap-2 px-4 py-2 border border-[rgb(0,128,77)] text-[rgb(0,128,77)] hover:bg-[rgb(0,128,77)] hover:text-white bg-white text-sm font-medium rounded-[5px] transition-colors cursor-pointer shrink-0"
        >
          <Plus className="h-4 w-4" />
          Add Asset
        </button>
      </div>

      {/* Mobile Stats */}
      <div className="sm:hidden grid grid-cols-4 gap-3 mb-4 text-center">
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[#16191f]">{stats.total}</p>
          <p className="text-xs text-[#545b64]">Total</p>
        </div>
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[rgb(0,128,77)]">{stats.inUse}</p>
          <p className="text-xs text-[#545b64]">In Use</p>
        </div>
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[#0073bb]">{stats.inHouse}</p>
          <p className="text-xs text-[#545b64]">In House</p>
        </div>
        <div className="bg-white border border-[#d5d5d5] rounded-[5px] p-3">
          <p className="text-lg font-bold text-[#d97706]">{stats.repair}</p>
          <p className="text-xs text-[#545b64]">Repair</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#d5d5d5] rounded-[5px] mb-5">
        <div className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#687078]" />
                <input
                  type="text"
                  placeholder="Search by serial, model, assignee, or MAC ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 h-8 text-sm border border-[#aab7b8] rounded-[5px] focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none"
                />
              </div>
            </div>
            <div className="w-full md:w-48">
              <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">Category</label>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#687078]" />
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full pl-10 pr-4 h-8 text-sm border border-[#aab7b8] rounded-[5px] bg-white focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  <option value="Laptop">Laptop</option>
                  <option value="Monitor">Monitor</option>
                  <option value="Mouse">Mouse</option>
                  <option value="Charger">Charger</option>
                  <option value="Cable">Cable</option>
                  <option value="Others">Others</option>
                </select>
              </div>
            </div>
            <div className="w-full md:w-48">
              <label className="block text-xs font-bold text-[#545b64] uppercase tracking-wide mb-1">Status</label>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#687078]" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full pl-10 pr-4 h-8 text-sm border border-[#aab7b8] rounded-[5px] bg-white focus:border-[#16191f] focus:ring-1 focus:ring-[#16191f] focus:outline-none appearance-none cursor-pointer"
                >
                  <option value="all">All Status</option>
                  <option value="In Use">In Use</option>
                  <option value="InHouse">In House</option>
                  <option value="Transit">In Transit</option>
                  <option value="Repair">Under Repair</option>
                  <option value="Damage">Damaged</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assets List */}
      <div className="bg-white border border-[#d5d5d5] rounded-[5px]">
        <div className="border-b border-[#d5d5d5] px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-bold text-[#16191f]">Assets ({filteredAssets.length})</span>
          <span className="text-xs text-[#545b64]">Showing {filteredAssets.length} of {assets.length}</span>
        </div>

        {filteredAssets.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-14 h-14 mx-auto mb-4 bg-[#f5f5f5] rounded-full flex items-center justify-center">
              <Package className="h-7 w-7 text-[#aab7b8]" />
            </div>
            <h3 className="text-sm font-bold text-[#16191f] mb-1">No assets found</h3>
            <p className="text-sm text-[#545b64] mb-5">
              {searchTerm || categoryFilter !== 'all' || statusFilter !== 'all' 
                ? 'Try adjusting your search or filter' 
                : 'Add your first asset to get started'}
            </p>
            {!searchTerm && categoryFilter === 'all' && statusFilter === 'all' && (
              <button 
                onClick={() => navigate('/inventory/create')} 
                className="inline-flex items-center gap-2 px-4 py-2 border border-[rgb(0,128,77)] text-[rgb(0,128,77)] hover:bg-[rgb(0,128,77)] hover:text-white bg-white text-sm font-medium rounded-[5px] transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add Asset
              </button>
            )}
          </div>
        ) : (
          <div className="divide-y divide-[#e8e8e8]">
            {filteredAssets.map((asset) => {
              const statusStyle = getStatusStyle(asset.status);
              
              return (
                <div 
                  key={asset.id} 
                  className="p-4 hover:bg-[#fafafa] transition-colors cursor-pointer" 
                  onClick={() => navigate(`/inventory/${asset.id}`)}
                >
                  <div className="flex items-start gap-4">
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-2">
                        <span className="text-sm font-bold text-[#16191f]">{asset.serial_number}</span>
                        <span className={`text-[9px] font-medium px-1 py-px rounded w-fit leading-tight ${statusStyle.bg} ${statusStyle.text}`}>
                          {getStatusLabel(asset.status)}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-1 gap-x-4 text-xs text-[#545b64]">
                        <div className="flex items-center gap-1.5">
                          <Package className="h-3.5 w-3.5 text-[#888] shrink-0" />
                          <span className="truncate">{asset.category}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Monitor className="h-3.5 w-3.5 text-[#888] shrink-0" />
                          <span className="truncate">{asset.model}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Mail className="h-3.5 w-3.5 text-[#0073bb] shrink-0" />
                          <span className="truncate text-[#0073bb]">{asset.current_assignee_name || '-'}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#888] shrink-0" />
                          <span>{asset.purchase_date ? new Date(asset.purchase_date).toLocaleDateString() : '-'}</span>
                        </div>
                      </div>

                      {asset.mac_id && (
                        <div className="mt-2">
                          <span className="px-1 py-px bg-[#f5f5f5] text-[#545b64] text-[9px] rounded leading-tight">
                            MAC: {asset.mac_id}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                      <button 
                        onClick={() => navigate(`/inventory/${asset.id}`)} 
                        className="p-2 text-[#545b64] hover:text-[#16191f] hover:bg-[#f0f0f0] rounded-[5px] transition-colors cursor-pointer" 
                        title="View"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => navigate(`/inventory/${asset.id}/edit`)} 
                        className="p-2 text-[#545b64] hover:text-[#16191f] hover:bg-[#f0f0f0] rounded-[5px] transition-colors cursor-pointer" 
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      {(user?.role === 'admin' || user?.role === 'hr') && (
                        <button 
                          onClick={() => handleDelete(asset.id)} 
                          className="p-2 text-[#545b64] hover:text-[#c0392b] hover:bg-[#fef2f2] rounded-[5px] transition-colors cursor-pointer" 
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryList;