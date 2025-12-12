import { useState, useEffect } from 'react';
import './App.css';
import HttpClient from './HttpClient';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import type { User, UserResponse, NewUser } from './types/User.type';

const httpClient = new HttpClient();

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await httpClient.get('users/all');
      if (!response.ok) {
        throw new Error('Error al cargar los usuarios');
      }
      const data: UserResponse = await response.json();
      setUsers(data.users);
    } catch (error) {
      console.error('Error fetching users:', error);
      setError('No se pudieron cargar los usuarios. Verifica que el servidor esté corriendo.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async (newUser: NewUser | User) => {
    setLoading(true);
    setError('');
    try {
      const userToSend = {
        id: -1,
        name: newUser.name,
        email: newUser.email,
        created: new Date().toISOString()
      };
      const response = await httpClient.post('users/add', { user: userToSend });
      if (!response.ok) {
        throw new Error('Error al agregar el usuario');
      }
      await fetchUsers();
    } catch (error) {
      console.error('Error adding user:', error);
      setError('No se pudo agregar el usuario');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUser = async (updatedUser: User) => {
    setLoading(true);
    setError('');
    try {
      const response = await httpClient.put('users/update', { user: updatedUser });
      if (!response.ok) {
        throw new Error('Error al actualizar el usuario');
      }
      await fetchUsers();
      setEditingUser(null);
    } catch (error) {
      console.error('Error updating user:', error);
      setError('No se pudo actualizar el usuario');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id: number) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await httpClient.delete(`users/delete/${id}`);
      if (!response.ok) {
        throw new Error('Error al eliminar el usuario');
      }
      await fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      setError('No se pudo eliminar el usuario');
    } finally {
      setLoading(false);
    }
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
  };

  const handleFormSubmit = (user: NewUser | User) => {
    if (editingUser) {
      handleUpdateUser(user as User);
    } else {
      handleAddUser(user);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Gestión de Usuarios</h1>
        <p>Sistema CRUD completo</p>
      </header>

      <main className="main-content">
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <section className="form-section">
          <h2>{editingUser ? 'Editar Usuario' : 'Agregar Nuevo Usuario'}</h2>
          <UserForm
            onSubmit={handleFormSubmit}
            onCancel={editingUser ? handleCancelEdit : undefined}
            editingUser={editingUser}
            buttonText={editingUser ? 'Actualizar' : 'Agregar'}
          />
        </section>

        <section className="list-section">
          <h2>Lista de Usuarios ({users.length})</h2>
          {loading ? (
            <div className="loading">Cargando...</div>
          ) : (
            <UserList
              users={users}
              onEdit={handleEditUser}
              onDelete={handleDeleteUser}
            />
          )}
        </section>
      </main>

      <footer className="footer">
        
      </footer>
    </div>
  );
}

export default App;
