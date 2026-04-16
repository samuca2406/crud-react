import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { User } from '../types/User';

export function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.id === id);
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [id]);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map(u => u.id === id ? { ...u, name, email } : u);
    
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    navigate('/');
  };

  return (
    <div>
      <h1>Editar Usuário</h1>
      <form onSubmit={handleUpdate}>
        <input value={name} onChange={e => setName(e.target.value)} required /><br/>
        <input value={email} onChange={e => setEmail(e.target.value)} required /><br/>
        <button type="submit">Atualizar</button>
        <button type="button" onClick={() => navigate('/')}>Cancelar</button>
      </form>
    </div>
  );
}