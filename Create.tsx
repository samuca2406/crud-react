import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types/User';

export function Create() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email
    };

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    localStorage.setItem('users', JSON.stringify([...users, newUser]));
    navigate('/');
  };

  return (
    <div>
      <h1>Criar Usuário</h1>
      <form onSubmit={handleSubmit}>
        <input placeholder="Nome" value={name} onChange={e => setName(e.target.value)} required /><br/>
        <input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required /><br/>
        <button type="submit">Salvar</button>
        <button type="button" onClick={() => navigate('/')}>Cancelar</button>
      </form>
    </div>
  );
}