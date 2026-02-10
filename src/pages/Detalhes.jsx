// src/pages/Detalhes.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function Detalhes() {
  const { id } = useParams(); // Pega o ID da URL (ex: se for /anuncio/1, id = 1)
  const [veiculo, setVeiculo] = useState(null);

  useEffect(() => {
    // Busca APENAS o veículo com o ID específico
    fetch(`http://localhost:3000/veiculos/${id}`)
      .then(resposta => resposta.json())
      .then(dados => setVeiculo(dados))
      .catch(erro => console.error("Erro:", erro));
  }, [id]);

  // Se ainda não carregou os dados, mostra mensagem
  if (!veiculo) {
    return <div style={{ padding: '20px' }}>Carregando detalhes...</div>;
  }

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      {/* Botão de Voltar */}
      <Link to="/" style={{ textDecoration: 'none', color: '#666' }}>
        ← Voltar para a lista
      </Link>

      <div style={{ marginTop: '20px', border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
        <h1>{veiculo.titulo}</h1>
        
        <img 
          src={veiculo.imagem} 
          alt={veiculo.titulo} 
          style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px' }} 
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
          <h2 style={{ color: 'green' }}>{veiculo.preco}</h2>
          <span style={{ background: '#eee', padding: '5px 10px', borderRadius: '4px' }}>
            {veiculo.ano} • {veiculo.km} km
          </span>
        </div>

        <h3>Descrição</h3>
        <p>{veiculo.descricao}</p>

        <div style={{ marginTop: '20px', background: '#f9f9f9', padding: '15px', borderRadius: '5px' }}>
          <h3>📞 Contato do Vendedor</h3>
          <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{veiculo.contato}</p>
          <button style={{ background: '#25d366', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer' }}>
            Chamar no WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}

export default Detalhes;