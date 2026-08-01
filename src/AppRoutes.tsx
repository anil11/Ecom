import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';
// import Menu from './pages/Menu';
// import Order from './pages/Order';
// import NotFound from './pages/NotFound';
// Ensure the import path matches the actual folder/file name (case-sensitive)
import Layout from './layout/layout.tsx';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout>Home page</Layout>} />
        {/* <Route path="/menu" element={<Menu />} />
        <Route path="/order" element={<Order />} />
        <Route path="*" element={<NotFound />} /> */}
        <Route path="/user-profile" element={<span>User Profile</span>} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
