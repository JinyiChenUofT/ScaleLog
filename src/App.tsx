import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import AnimalDetail from './pages/AnimalDetail';
import AddAnimal from './pages/AddAnimal';
import Layout from './components/Layout';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/animal/new" element={<AddAnimal />} />
          <Route path="/animal/:id" element={<AnimalDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
