// src/pages/Cadastro.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Cadastro() {
  const navigate = useNavigate(); // Hook para navegar entre páginas

  // Estado inicial do formulário (objeto com todos os campos)
  const [form, setForm] = useState({
    titulo: '',
    descricao: '',
    preco: '',
    ano: '',
    km: '',
    contato: '',
    imagem: ''
  });

  // Função que atualiza o estado quando o usuário digita
  const handleChange = (e) => {
    setForm({
      ...form,                // Mantém o que já estava
      [e.target.name]: e.target.value // Atualiza só o campo que mudou
    });
  };

  // Função que envia os dados quando clica em "Salvar"
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que a página recarregue

    // Validação simples
    if (!form.titulo || !form.preco || !form.contato) {
      alert("Por favor, preencha os campos obrigatórios!");
      return;
    }

    try {
      // Envia para o JSON Server (POST)
      const resposta = await fetch('http://localhost:3000/veiculos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (resposta.ok) {
        alert("Anúncio cadastrado com sucesso!");
        navigate('/'); // Redireciona para a Home
      } else {
        alert("Erro ao cadastrar.");
      }
    } catch (erro) {
      console.error("Erro na requisição:", erro);
      alert("Erro ao conectar com o servidor.");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Novo Anúncio</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        
        <input 
          type="text" name="titulo" placeholder="Título (ex: Honda Civic)" 
          value={form.titulo} onChange={handleChange} required 
          style={{ padding: '8px' }}
        />
        
        <textarea 
          name="descricao" placeholder="Descrição do veículo" 
          value={form.descricao} onChange={handleChange}
          style={{ padding: '8px' }}
        />
        
        <input 
          type="text" name="preco" placeholder="Preço (ex: 115.000)" 
          value={form.preco} onChange={handleChange} required 
          style={{ padding: '8px' }}
        />

        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="number" name="ano" placeholder="Ano" 
            value={form.ano} onChange={handleChange} 
            style={{ padding: '8px', flex: 1 }}
          />
          <input 
            type="number" name="km" placeholder="KM" 
            value={form.km} onChange={handleChange} 
            style={{ padding: '8px', flex: 1 }}
          />
        </div>

        <input 
          type="text" name="contato" placeholder="Contato (Telefone/Email)" 
          value={form.contato} onChange={handleChange} required 
          style={{ padding: '8px' }}
        />

        <input 
          type="url" name="imagem" placeholder="URL da Imagem (Link da foto)" 
          value={form.imagem} onChange={handleChange} 
          style={{ padding: '8px' }}
        />

        <button type="submit" style={{ padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}>
          Cadastrar Veículo
        </button>
      </form>
    </div>
  );
}

export default Cadastro;