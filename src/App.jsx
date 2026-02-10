import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importe os componentes REAIS
import Home from './pages/Home';       // <--- Importe a Home
import Cadastro from './pages/Cadastro';
import Detalhes from './pages/Detalhes';

// Placeholder para Detalhes (ainda vamos fazer esse)
const DetalhesPlaceholder = () => <h1>Detalhes do Veículo</h1>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Use o componente Home aqui */}
        <Route path="/" element={<Home />} />
        <Route path="/anuncio/:id" element={<Detalhes />} />
        
        <Route path="/cadastrar" element={<Cadastro />} />
        <Route path="/anuncio/:id" element={<DetalhesPlaceholder />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;