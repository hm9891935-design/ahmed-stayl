import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header, Footer } from './Section';
import { Home, Users } from './Pages';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contests" element={<Home />} />
        <Route path="/contest-details" element={<Home />} />
        <Route path="/categories" element={<Home />} />
        <Route path="/users" element={<Users />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;