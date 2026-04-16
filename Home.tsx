import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { User } from '../types/User';

export function Home() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem('users') || '[]');
    setUsers(savedUsers);
  }, []);

  const deleteUser = (id: string) => {
    const filteredUsers = users.filter(user => user.id !== id);
    setUsers(filteredUsers);
    localStorage.setItem('users', JSON.stringify(filteredUsers));
  };

  return (
    <div>
      <h1>Lista de Usuários</h1>
      <Link visualization-id="btn-create" to="/create" style={{ marginBottom: '20px', display: 'inline-block' }}>
        + Novo Usuário
      </Link>
      
      <table border={1} style={{ width: '100%', textAlign: 'left' }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <Link to={`/edit/${user.id}`}>Editar</Link>
                <button onClick={() => deleteUser(user.id)} style={{ marginLeft: '10px' }}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}