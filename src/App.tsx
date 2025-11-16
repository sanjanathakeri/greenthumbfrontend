// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Dashboard from './pages/Dashboard';
// import SoilAnalysis from './pages/SoilAnalysis';
// import PlantHealth from './pages/PlantHealth';
// import CropRecommendations from './pages/CropRecommendations';
// import Calendar from './pages/Calendar';
// import Sustainability from './pages/Sustainability';
// import Login from './pages/Login';
// import Signup from './pages/Signup';
// import Sidebar from './components/Sidebar';
// import { isAuthenticated } from './services/authApi'; // USES authApi

// // Protected Route - Uses MongoDB authentication
// function ProtectedRoute({ children }: { children: React.ReactNode }) {
//   return isAuthenticated() ? <>{children}</> : <Navigate to="/login" replace />;
// }

// // Main layout for protected pages
// function AppLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <div className="flex min-h-screen bg-background">
//       <Sidebar />
//       <div className="flex-1 flex flex-col">
//         <main className="flex-1 overflow-auto p-6">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }

// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<Navigate to="/login" replace />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         {/* Protected Routes - All use MongoDB backend */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <AppLayout><Dashboard /></AppLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/soil-analysis"
//           element={
//             <ProtectedRoute>
//               <AppLayout><SoilAnalysis /></AppLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/plant-health"
//           element={
//             <ProtectedRoute>
//               <AppLayout><PlantHealth /></AppLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/crop-recommendations"
//           element={
//             <ProtectedRoute>
//               <AppLayout><CropRecommendations /></AppLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/calendar"
//           element={
//             <ProtectedRoute>
//               <AppLayout><Calendar /></AppLayout>
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/sustainability"
//           element={
//             <ProtectedRoute>
//               <AppLayout><Sustainability /></AppLayout>
//             </ProtectedRoute>
//           }
//         />

//         {/* Redirect unknown routes */}
//         <Route path="*" element={<Navigate to="/login" replace />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import SoilAnalysis from './pages/SoilAnalysis';
import PlantHealth from './pages/PlantHealth';
import CropRecommendations from './pages/CropRecommendations';
import Calendar from './pages/Calendar';
import SmartCalendar from './pages/SmartCalendar'; // NEW IMPORT
import Sustainability from './pages/Sustainability';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Sidebar from './components/Sidebar';
import { isAuthenticated } from './services/authApi';

// Protected Route - Uses MongoDB authentication
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  return isAuthenticated() ? <>{children}</> : <Navigate to="/login" replace />;
}

// Main layout for protected pages
function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes - All use MongoDB backend */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppLayout><Dashboard /></AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/soil-analysis"
          element={
            <ProtectedRoute>
              <AppLayout><SoilAnalysis /></AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/plant-health"
          element={
            <ProtectedRoute>
              <AppLayout><PlantHealth /></AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/crop-recommendations"
          element={
            <ProtectedRoute>
              <AppLayout><CropRecommendations /></AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/calendar"
          element={
            <ProtectedRoute>
              <AppLayout><Calendar /></AppLayout>
            </ProtectedRoute>
          }
        />
        {/* NEW ROUTE - Smart Calendar */}
        <Route
          path="/smart-calendar"
          element={
            <ProtectedRoute>
              <AppLayout><SmartCalendar /></AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/sustainability"
          element={
            <ProtectedRoute>
              <AppLayout><Sustainability /></AppLayout>
            </ProtectedRoute>
          }
        />

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;