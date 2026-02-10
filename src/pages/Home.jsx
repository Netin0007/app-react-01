// src/pages/Home.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  // Estado para guardar a lista de veículos
  const [veiculos, setVeiculos] = useState([]);

  // useEffect: Executa assim que a tela carrega
  useEffect(() => {
    // Busca os dados no JSON Server
    fetch('http://localhost:3000/veiculos')
      .then(resposta => resposta.json())
      .then(dados => setVeiculos(dados))
      .catch(erro => console.error("Erro ao buscar dados:", erro));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Veículos à Venda</h1>
      
      {/* Botão para ir para a página de Cadastro */}
      <Link to="/cadastrar" style={{ display: 'inline-block', marginBottom: '20px', padding: '10px', background: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
        + Anunciar Veículo
      </Link>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {/* Aqui fazemos o loop (map) para criar um card para cada veículo */}
        {veiculos.map(carro => (
          <div key={carro.id} style={{ border: '1px solid #ccc', padding: '10px', width: '250px', borderRadius: '8px' }}>
            
            {/* Exibe a imagem se existir */}
            <img 
              src={carro.imagem} 
              alt={carro.titulo} 
              style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px' }} 
            />
            
            <h3>{carro.titulo}</h3>
            <p style={{ fontWeight: 'bold', color: 'green' }}>{carro.preco}</p>
            
            {/* Link para a página de Detalhes (Task-02) */}
            <Link to={`/anuncio/${carro.id}`} style={{ color: 'blue', textDecoration: 'none' }}>
              Ver Detalhes
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;