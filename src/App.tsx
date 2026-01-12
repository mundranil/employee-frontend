// // import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// // import { useAuthStore } from './store/authStore';
// // import Layout from './components/layout/Layout';
// // import Login from './pages/auth/Login';
// // import Dashboard from './pages/dashboard/Dashboard';

// // // Import Jobs Module Components
// // import JobsList from './pages/jobs/JobsList';
// // import CreateJob from './pages/jobs/CreateJob';
// // import JobDetail from './pages/jobs/JobDetail';
// // import EditJob from './pages/jobs/EditJob';

// // import ReferralList from './pages/referrals/ReferralList';
// // import CreateReferral from './pages/referrals/CreateReferral';
// // import ReferralDetail from './pages/referrals/ReferralDetail';
// // import EditReferral from './pages/referrals/EditReferral';

// // // Protected Route Component
// // function ProtectedRoute({ children }: { children: React.ReactNode }) {
// //   const { isAuthenticated } = useAuthStore();
  
// //   if (!isAuthenticated) {
// //     return <Navigate to="/login" replace />;
// //   }
  
// //   return <>{children}</>;
// // }

// // // Public Route Component (redirect if already logged in)
// // function PublicRoute({ children }: { children: React.ReactNode }) {
// //   const { isAuthenticated } = useAuthStore();
  
// //   if (isAuthenticated) {
// //     return <Navigate to="/dashboard" replace />;
// //   }
  
// //   return <>{children}</>;
// // }

// // function App() {
// //   return (
// //     <BrowserRouter>
// //       <Routes>
// //         {/* Public Routes */}
// //         <Route
// //           path="/login"
// //           element={
// //             <PublicRoute>
// //               <Login />
// //             </PublicRoute>
// //           }
// //         />

// //         {/* Protected Routes */}
// //         <Route
// //           path="/"
// //           element={
// //             <ProtectedRoute>
// //               <Layout />
// //             </ProtectedRoute>
// //           }
// //         >
// //           <Route index element={<Navigate to="/dashboard" replace />} />
// //           <Route path="dashboard" element={<Dashboard />} />
          
// //           {/* Job Routes */}
// //           <Route path="jobs" element={<JobsList />} />
// //           <Route path="jobs/create" element={<CreateJob />} />
// //           <Route path="jobs/:id" element={<JobDetail />} />
// //           <Route path="jobs/:id/edit" element={<EditJob />} />
          
// //           {/* Referral Routes */}
// //           {/* <Route path="referrals" element={<div className="p-8">Referrals Page - Coming Soon</div>} />
// //           <Route path="referrals/create" element={<div className="p-8">Create Referral - Coming Soon</div>} />
// //           <Route path="referrals/:id" element={<div className="p-8">Referral Details - Coming Soon</div>} /> */}
// //           <Route path="referrals" element={<ReferralList />} />
// //           <Route path="referrals/create" element={<CreateReferral />} />
// //           <Route path="referrals/:id" element={<ReferralDetail />} />
// //           <Route path="referrals/:id/edit" element={<EditReferral />} />
          
// //           {/* Inventory Routes */}
// //           <Route path="inventory" element={<div className="p-8">Inventory Page - Coming Soon</div>} />
// //           <Route path="inventory/create" element={<div className="p-8">Create Asset - Coming Soon</div>} />
// //           <Route path="inventory/:id" element={<div className="p-8">Asset Details - Coming Soon</div>} />
// //         </Route>

// //         {/* 404 Not Found */}
// //         <Route path="*" element={<Navigate to="/dashboard" replace />} />
// //       </Routes>
// //     </BrowserRouter>
// //   );
// // }

// // export default App;

// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { useAuthStore } from './store/authStore';
// import Layout from './components/layout/Layout';
// import Login from './pages/auth/Login';
// import Dashboard from './pages/dashboard/Dashboard';

// // Import Jobs Module Components
// import JobsList from './pages/jobs/JobsList';
// import CreateJob from './pages/jobs/CreateJob';
// import JobDetail from './pages/jobs/JobDetail';
// import EditJob from './pages/jobs/EditJob';

// // Import Referral Module Components
// import ReferralList from './pages/referrals/ReferralList';
// import CreateReferral from './pages/referrals/CreateReferral';
// import ReferralDetail from './pages/referrals/ReferralDetail';
// import EditReferral from './pages/referrals/EditReferral';

// // Protected Route Component
// function ProtectedRoute({ children }: { children: React.ReactNode }) {
//   const { isAuthenticated } = useAuthStore();
  
//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }
  
//   return <>{children}</>;
// }

// // Public Route Component (redirect if already logged in)
// function PublicRoute({ children }: { children: React.ReactNode }) {
//   const { isAuthenticated } = useAuthStore();
  
//   if (isAuthenticated) {
//     return <Navigate to="/dashboard" replace />;
//   }
  
//   return <>{children}</>;
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         {/* Public Routes */}
//         <Route
//           path="/login"
//           element={
//             <PublicRoute>
//               <Login />
//             </PublicRoute>
//           }
//         />

//         {/* Protected Routes */}
//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <Layout />
//             </ProtectedRoute>
//           }
//         >
//           <Route index element={<Navigate to="/dashboard" replace />} />
//           <Route path="dashboard" element={<Dashboard />} />
          
//           {/* Job Routes */}
//           <Route path="jobs" element={<JobsList />} />
//           <Route path="jobs/create" element={<CreateJob />} />
//           <Route path="jobs/:id" element={<JobDetail />} />
//           <Route path="jobs/:id/edit" element={<EditJob />} />
          
//           {/* Referral Routes - VERIFIED PATHS */}
//           <Route path="referrals" element={<ReferralList />} />
//           <Route path="referrals/create" element={<CreateReferral />} />
//           <Route path="referrals/:id" element={<ReferralDetail />} />
//           <Route path="referrals/:id/edit" element={<EditReferral />} />
          
//           {/* Inventory Routes */}
//           <Route path="inventory" element={<div className="p-8">Inventory Page - Coming Soon</div>} />
//           <Route path="inventory/create" element={<div className="p-8">Create Asset - Coming Soon</div>} />
//           <Route path="inventory/:id" element={<div className="p-8">Asset Details - Coming Soon</div>} />
//         </Route>

//         {/* 404 Not Found */}
//         <Route path="*" element={<Navigate to="/dashboard" replace />} />
//       </Routes>
//     </BrowserRouter>
//   ); 
// }

// export default App;

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Layout from './components/layout/Layout';
import Login from './pages/auth/Login';
import Dashboard from './pages/dashboard/Dashboard';

// Import Jobs Module Components
import JobsList from './pages/jobs/JobsList';
import CreateJob from './pages/jobs/CreateJob';
import JobDetail from './pages/jobs/JobDetail';
import EditJob from './pages/jobs/EditJob';

// Import Referral Module Components
import ReferralList from './pages/referrals/ReferralList';
import CreateReferral from './pages/referrals/CreateReferral';
import ReferralDetail from './pages/referrals/ReferralDetail';
import EditReferral from './pages/referrals/EditReferral';

// Import Inventory Module Components
import InventoryList from './pages/inventory/Inventorylist';
import CreateInventory from './pages/inventory/CreateInventory';
import InventoryDetail from './pages/inventory/InventoryDetail';
import EditInventory from './pages/inventory/EditInventory';

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

// Public Route Component (redirect if already logged in)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore();
  
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          
          {/* Job Routes */}
          <Route path="jobs" element={<JobsList />} />
          <Route path="jobs/create" element={<CreateJob />} />
          <Route path="jobs/:id" element={<JobDetail />} />
          <Route path="jobs/:id/edit" element={<EditJob />} />
          
          {/* Referral Routes */}
          <Route path="referrals" element={<ReferralList />} />
          <Route path="referrals/create" element={<CreateReferral />} />
          <Route path="referrals/:id" element={<ReferralDetail />} />
          <Route path="referrals/:id/edit" element={<EditReferral />} />
          
          {/* Inventory Routes */}
          <Route path="inventory" element={<InventoryList />} />
          <Route path="inventory/create" element={<CreateInventory />} />
          <Route path="inventory/:id" element={<InventoryDetail />} />
          <Route path="inventory/:id/edit" element={<EditInventory />} />
        </Route>

        {/* 404 Not Found */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  ); 
}

export default App;