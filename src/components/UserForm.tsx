import { useState, useEffect } from 'react';
import type { User, NewUser } from '../types/User.type';

type UserFormProps = {
    onSubmit: (user: NewUser | User) => void;
    onCancel?: () => void;
    editingUser?: User | null;
    buttonText?: string;
};

const UserForm = ({ onSubmit, onCancel, editingUser, buttonText = 'Agregar' }: UserFormProps) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (editingUser) {
            setName(editingUser.name);
            setEmail(editingUser.email);
        } else {
            setName('');
            setEmail('');
        }
    }, [editingUser]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!name.trim() || !email.trim()) {
            alert('Por favor completa todos los campos');
            return;
        }

        if (editingUser) {
            onSubmit({
                ...editingUser,
                name: name.trim(),
                email: email.trim(),
            });
        } else {
            onSubmit({
                name: name.trim(),
                email: email.trim(),
            });
        }

        setName('');
        setEmail('');
    };

    const handleCancel = () => {
        setName('');
        setEmail('');
        onCancel?.();
    };

    return (
        <form onSubmit={handleSubmit} className="user-form">
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Nombre"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                />
            </div>
            <div className="form-group">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input"
                />
            </div>
            <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                    {buttonText}
                </button>
                {editingUser && onCancel && (
                    <button type="button" onClick={handleCancel} className="btn btn-secondary">
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
};

export default UserForm;
