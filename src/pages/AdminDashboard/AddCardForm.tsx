import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext.tsx';
import type { CardCategory } from '../../types';
import { X, Tag, DollarSign, Languages, Folder, Calendar, Image as ImageIcon, Upload, Plus } from 'lucide-react';
import { getDirectImageURL } from './ImageUtils.ts';

export const AddCardForm: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { addCard, currentUser } = useStore();
    const [formData, setFormData] = useState({
        name: '',
        image: '',
        price: '',
        language: 'English',
        category: 'Vintage' as CardCategory,
        publish_date: new Date().toISOString().slice(0, 16),
        uploaded_by: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addCard({
            ...formData,
            image: getDirectImageURL(formData.image),
            price: Number(formData.price),
            publish_date: new Date(formData.publish_date).toISOString(),
            uploaded_by: currentUser?.username
        });
        onClose();
    };

    return (
        <div className="glass animate-fade-in" style={{
            width: '100%',
            borderRadius: '2rem',
            padding: '2rem',
            marginBottom: '2.5rem',
            border: '1px solid var(--primary)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ padding: '0.5rem', background: 'var(--primary)', borderRadius: '0.75rem', color: '#000' }}>
                        <Plus size={20} />
                    </div>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Añadir Nueva Carta</h2>
                </div>
                <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '0.5rem', borderRadius: '50%', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex' }}><X size={20} /></button>
            </div>
                <form onSubmit={handleSubmit} className="form-grid">
                    <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label className="form-label">
                            <Tag size={16} /> Nombre de la Carta
                        </label>
                        <input required type="text" placeholder="Pikachu Illustrator..." value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="form-input" />
                    </div>

                    <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <label className="form-label">
                            <ImageIcon size={16} /> Imagen de la Carta
                        </label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '0.75rem', alignItems: 'center' }}>
                            <input
                                type="url"
                                placeholder="Pega un enlace de Google Drive o web..."
                                value={formData.image.startsWith('data:') ? '' : formData.image}
                                onChange={e => setFormData({ ...formData, image: e.target.value })}
                                className="form-input"
                            />
                            <label className="upload-button">
                                <Upload size={18} /> Subir
                                <input type="file" accept="image/*" onChange={e => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        const reader = new FileReader();
                                        reader.onloadend = () => setFormData({ ...formData, image: reader.result as string });
                                        reader.readAsDataURL(file);
                                    }
                                }} style={{ display: 'none' }} />
                            </label>
                        </div>
                        {formData.image && (
                            <div className="image-preview-container">
                                <img
                                    src={getDirectImageURL(formData.image)}
                                    alt="Preview"
                                    className="image-preview-admin"
                                    onError={(e) => e.currentTarget.style.display = 'none'}
                                    onLoad={(e) => e.currentTarget.style.display = 'block'}
                                />
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Vista previa del diseño</span>
                            </div>
                        )}
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label className="form-label">
                            <DollarSign size={16} /> Precio (USD)
                        </label>
                        <input required type="number" step="0.01" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} className="form-input" />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label className="form-label">
                            <Languages size={16} /> Idioma
                        </label>
                        <div className="select-container">
                            <select
                                value={formData.language}
                                onChange={e => setFormData({ ...formData, language: e.target.value })}
                                className="form-select"
                            >
                                <option value="English">Inglés</option>
                                <option value="Spanish">Español</option>
                                <option value="Japanese">Japonés</option>
                                <option value="Korean">Coreano</option>
                                <option value="Chinese">Chino</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label className="form-label">
                            <Folder size={16} /> Categoría
                        </label>
                        <div className="select-container">
                            <select
                                value={formData.category}
                                onChange={e => setFormData({ ...formData, category: e.target.value as CardCategory })}
                                className="form-select"
                            >
                                <option value="Vintage">Vintage</option>
                                <option value="Playable">Jugable</option>
                                <option value="Claim">Claim</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <label className="form-label">
                            <Calendar size={16} /> Fecha Lanzamiento
                        </label>
                        <input type="datetime-local" value={formData.publish_date} onChange={e => setFormData({ ...formData, publish_date: e.target.value })} className="form-input" />
                    </div>

                    <div style={{ gridColumn: 'span 2', display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                        <button type="button" onClick={onClose} className="btn-secondary" style={{ flex: 1 }}>Cerrar</button>
                        <button type="submit" className="btn-primary" style={{ flex: 2 }}>Guardar Carta</button>
                    </div>
                </form>
        </div>
    );
};
