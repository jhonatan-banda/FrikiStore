import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import type { PokemonCard, Claim, UserProfile } from '../types';

interface StoreContextType {
    cards: PokemonCard[];
    claims: Claim[];
    currentUser: UserProfile | null;
    loadingAuth: boolean;
    pendingGoogleUser: { uid: string, email: string } | null;

    // Auth actions
    isAuthModalOpen: boolean;
    setIsAuthModalOpen: (isOpen: boolean) => void;
    signInWithGoogle: () => void;
    signInWithEmail: (email: string, pass: string) => Promise<{ error?: string }>;
    signUpWithEmail: (email: string, pass: string, name: string, username: string, whatsapp: string) => Promise<{ error?: string }>;
    completeProfile: (name: string, username: string, whatsapp: string) => Promise<{ error?: string }>;
    updateProfile: (name: string, username: string, whatsapp: string) => Promise<{ error?: string }>;
    logout: () => void;
    checkAvailability: (data: { username?: string, whatsapp?: string, email?: string }) => Promise<boolean>;
    showToast: (message: string, type: 'success' | 'error' | 'info') => void;



    // Card & Claim actions
    addCard: (card: Omit<PokemonCard, 'id' | 'status'>) => void;
    closeCard: (cardId: string) => void;
    deleteCard: (cardId: string) => void;
    addClaim: (claim: Omit<Claim, 'id' | 'timestamp'>) => void;
    removeClaim: (claimId: string) => void;
    rejectClaim: (claimId: string) => void;
    getWinner: (cardId: string) => Claim | null;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);



export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Auth State
    const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
    const [loadingAuth, setLoadingAuth] = useState(true);
    const [pendingGoogleUser, setPendingGoogleUser] = useState<{ uid: string, email: string } | null>(null);

    // Data State
    const [cards, setCards] = useState<PokemonCard[]>([]);
    const [claims, setClaims] = useState<Claim[]>([]);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    // Toast State
    const [toasts, setToasts] = useState<{ id: string, message: string, type: 'success' | 'error' | 'info' }[]>([]);

    const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3000);
    };



    // Effects
    useEffect(() => {
        const ADMIN_EMAILS = ['admin1@tusitio.com', 'admin2@tusitio.com'];

        const fetchUserWithAdmin = async (user: any) => {
            if (!user) {
                console.log("DEBUG: No user session found.");
                setLoadingAuth(false);
                return;
            }
            
            const userEmail = user.email?.toLowerCase().trim() || '';
            const meta = user.user_metadata || {};
            let isAdmin = ADMIN_EMAILS.includes(userEmail);
            
            console.log("DEBUG: Auth user detected:", userEmail, "Initial isAdmin:", isAdmin);

            try {
                const { data: profile, error } = await supabase
                    .from("profiles")
                    .select("*")
                    .eq("id", user.id)
                    .single();
                
                if (error) {
                    console.error("DEBUG: Error fetching profile from DB:", error);
                }
                
                setCurrentUser({
                    uid: user.id,
                    email: user.email || '',
                    name: profile?.name || meta.name || user.email?.split('@')[0] || '',
                    username: profile?.username || meta.username || '',
                    whatsapp: profile?.whatsapp || meta.whatsapp || '',
                    isAdmin: profile?.is_admin || isAdmin
                });
            } catch (err) {
                console.error("DEBUG: Fetch profile exception:", err);
                setCurrentUser({
                    uid: user.id,
                    email: user.email || '',
                    name: meta.name || user.email?.split('@')[0] || '',
                    username: meta.username || '',
                    whatsapp: meta.whatsapp || '',
                    isAdmin
                });
            }
            setLoadingAuth(false);
        };

        // Initial setup for Auth
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                fetchUserWithAdmin(session.user);
            }
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            if (session?.user) {
                fetchUserWithAdmin(session.user);
            } else {
                setCurrentUser(null);
            }
        });

        return () => subscription.unsubscribe();
    }, []);

    // Initial Data Fetch & Realtime
    useEffect(() => {
        const fetchInitialData = async () => {
            const { data: cardsData } = await supabase.from('cards').select('*').order('created_at', { ascending: false });
            if (cardsData) setCards(cardsData);

            const { data: claimsData } = await supabase.from('claims').select('*');
            if (claimsData) setClaims(claimsData);
        };

        fetchInitialData();

        // Subscribe to cards changes
        const cardsChannel = supabase.channel('cards-changes')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'cards' }, (payload) => {
                setCards(prev => {
                    if (prev.find(c => c.id === payload.new.id)) return prev;
                    return [payload.new as PokemonCard, ...prev];
                });
            })
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'cards' }, (payload) => {
                setCards(prev => prev.map(c => c.id === payload.new.id ? payload.new as PokemonCard : c));
            })
            .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'cards' }, (payload) => {
                setCards(prev => prev.filter(c => c.id !== payload.old.id));
            })
            .subscribe();

        // Subscribe to claims changes
        const claimsChannel = supabase.channel('claims-changes')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'claims' }, (payload) => {
                setClaims(prev => {
                    if (prev.find(c => c.id === payload.new.id)) return prev;
                    return [...prev, payload.new as Claim];
                });
            })
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'claims' }, (payload) => {
                setClaims(prev => prev.map(c => c.id === payload.new.id ? payload.new as Claim : c));
            })
            .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'claims' }, (payload) => {
                setClaims(prev => prev.filter(c => c.id !== payload.old.id));
            })
            .subscribe();

        return () => {
            supabase.removeChannel(cardsChannel);
            supabase.removeChannel(claimsChannel);
        };
    }, []);
    
    // Auth Helpers
    const checkAvailability = async (data: { username?: string, whatsapp?: string, email?: string }) => {
        let query = supabase.from('profiles').select('id');
        
        if (data.username) query = query.eq('username', data.username);
        else if (data.whatsapp) query = query.eq('whatsapp', data.whatsapp);
        else if (data.email) query = query.eq('email', data.email);

        const { data: existing } = await query;
        return !!(existing && existing.length > 0);
    };


    // Auth Actions
    const signInWithGoogle = async () => {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: window.location.origin
            }
        });
        if (error) showToast('Error al iniciar sesión con Google: ' + error.message, 'error');
    };

    const signInWithEmail = async (email: string, pass: string) => {
        const { error } = await supabase.auth.signInWithPassword({
            email, password: pass
        });
        if (error) return { error: error.message };

        showToast('¡Sesión iniciada con éxito!', 'success');
        setIsAuthModalOpen(false);
        return {};
    };

    const signUpWithEmail = async (email: string, pass: string, name: string, username: string, whatsapp: string) => {
        const { error } = await supabase.auth.signUp({
            email,
            password: pass,
            options: {
                data: { name, username, whatsapp }
            }
        });

        if (error) {
            if (error.message.includes('unique') || error.message.includes('already exists')) {
                return { error: 'Este correo ya está registrado.' };
            }
            return { error: error.message };
        }

        showToast('¡Cuenta creada! Revisa tu correo o verifica tu teléfono.', 'success');
        setIsAuthModalOpen(false);
        return {};
    };


    const completeProfile = async (name: string, username: string, whatsapp: string) => {
        if (!pendingGoogleUser) return { error: 'No pending profile' };
        
        const { error } = await supabase.from('profiles').upsert({
            id: pendingGoogleUser.uid,
            email: pendingGoogleUser.email,
            name,
            username,
            whatsapp,
            is_admin: false
        });

        if (error) {
            let msg = error.message;
            if (error.code === '23505') {
                if (msg.includes('whatsapp')) msg = 'Este número de WhatsApp ya está registrado.';
                else if (msg.includes('username')) msg = 'Este nombre de usuario ya está en uso.';
                else if (msg.includes('email')) msg = 'Este correo ya está registrado.';
            }
            showToast('Error: ' + msg, 'error');
            return { error: msg };
        }

        const newUser: UserProfile = {
            uid: pendingGoogleUser.uid,
            email: pendingGoogleUser.email,
            name,
            username,
            whatsapp
        };
        setCurrentUser(newUser);
        setPendingGoogleUser(null);
        setIsAuthModalOpen(false);
        showToast('¡Perfil completado con éxito!', 'success');
        return {};
    };

    const updateProfile = async (name: string, username: string, whatsapp: string) => {
        if (!currentUser) return { error: 'Not logged in' };

        // 1. Update Auth Metadata
        const { error: authError } = await supabase.auth.updateUser({
            data: { name, username, whatsapp }
        });
        if (authError) {
            showToast('Error al actualizar el perfil (Auth): ' + authError.message, 'error');
            return { error: authError.message };
        }

        // 2. Update Profiles Table
        const { error: profileError } = await supabase.from('profiles').update({
            name,
            username,
            whatsapp
        }).eq('id', currentUser.uid);

        if (profileError) {
            let msg = profileError.message;
            if (profileError.code === '23505') {
                if (msg.includes('whatsapp')) msg = 'Este número de WhatsApp ya está registrado por otro usuario.';
                else if (msg.includes('username')) msg = 'Este nombre de usuario ya está en uso.';
            }
            showToast('Error al actualizar el perfil: ' + msg, 'error');
            return { error: msg };
        }

        const updatedUser = { ...currentUser, name, username, whatsapp };
        setCurrentUser(updatedUser);
        showToast('¡Perfil actualizado con éxito!', 'success');

        return {};
    };

    const logout = async () => {
        await supabase.auth.signOut();
        setCurrentUser(null);
        setPendingGoogleUser(null);
        showToast('¡Sesión cerrada!', 'info');
        // Redirigir a home o sitio de netlify
        const netlifyUrl = 'https://frikistore-shop.netlify.app';
        if (window.location.hostname !== 'localhost') {
            window.location.href = netlifyUrl;
        } else {
            window.location.href = '/';
        }
    };

    // Store Actions
    const addCard = async (cardData: Omit<PokemonCard, 'id' | 'status'>) => {
        const { data, error } = await supabase.from('cards').insert([{
            ...cardData,
            status: 'Available'
        }]).select();

        if (error) {
            alert('Error adding card: ' + error.message);
        } else if (data) {
            setCards(prev => [data[0] as PokemonCard, ...prev]);
        }
    };

    const closeCard = async (cardId: string) => {
        // Optimistic update
        setCards(prev => prev.map(c => c.id === cardId ? { ...c, status: 'Closed' } : c));

        const { error } = await supabase.from('cards').update({ status: 'Closed' }).eq('id', cardId);
        if (error) {
            showToast('Error al cerrar carta: ' + error.message, 'error');
            // Rollback if needed, but fetch will clean it up
        }
    };

    const deleteCard = async (cardId: string) => {
        // Optimistic update
        setCards(prev => prev.filter(c => c.id !== cardId));
        setClaims(prev => prev.filter(c => c.card_id !== cardId));

        const { error } = await supabase.from('cards').delete().eq('id', cardId);
        if (error) showToast('Error al eliminar carta: ' + error.message, 'error');
    };

    const addClaim = async (claimData: Omit<Claim, 'id' | 'timestamp'>) => {
        // Prevent duplicate claims for the same card by the same user
        const existingClaim = claims.find(c => c.card_id === claimData.card_id && c.user_id === claimData.user_id);
        if (existingClaim && existingClaim.status !== 'rejected') {
            return;
        }

        const { data, error } = await supabase.from('claims').insert([{
            ...claimData,
            status: 'active'
        }]).select();

        if (error) {
            showToast('Error al añadir reclamo: ' + error.message, 'error');
        } else if (data) {
            setClaims(prev => [...prev, data[0] as Claim]);
        }
    };

    const removeClaim = async (claimId: string) => {
        const claimToRemove = claims.find(c => c.id === claimId);
        if (!claimToRemove) return;

        const card = cards.find(c => c.id === claimToRemove.card_id);
        if (card?.status === 'Closed') {
            showToast('No puedes quitar tu postulación: la carta ya está cerrada.', 'error');
            return;
        }

        // Optimistic update
        setClaims(prev => prev.filter(c => c.id !== claimId));

        const { error } = await supabase.from('claims').delete()
            .eq('id', claimId);

        if (error) {
            showToast('Error al eliminar reclamo: ' + error.message, 'error');
            // Re-fetch to sync
        }
    };

    const rejectClaim = async (claimId: string) => {
        // Optimistic update
        setClaims(prev => prev.map(c => c.id === claimId ? { ...c, status: 'rejected' } : c));

        const { error } = await supabase.from('claims').update({ status: 'rejected' }).eq('id', claimId);
        if (error) showToast('Error al rechazar reclamo: ' + error.message, 'error');
    };

    const getWinner = (cardId: string) => {
        const cardClaims = claims
            .filter(c => c.card_id === cardId && c.status !== 'rejected')
            .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

        return cardClaims.length > 0 ? cardClaims[0] : null;
    };

    return (
        <StoreContext.Provider value={{
            cards,
            claims,
            currentUser,
            loadingAuth,
            pendingGoogleUser,
            isAuthModalOpen,
            setIsAuthModalOpen,
            signInWithGoogle,
            signInWithEmail,
            signUpWithEmail,
            completeProfile,
            updateProfile,
            logout,
            checkAvailability,
            showToast,
            addCard,
            closeCard,
            deleteCard,
            addClaim,
            removeClaim,
            rejectClaim,
            getWinner
        }}>
            {children}
            {/* Toast Notifications UI */}
            <div className="toast-container">
                {toasts.map(toast => (
                    <div key={toast.id} className={`toast toast-${toast.type}`}>
                        {toast.type === 'success' && <span style={{ color: 'var(--success)' }}>✓</span>}
                        {toast.type === 'error' && <span style={{ color: 'var(--danger)' }}>✕</span>}
                        {toast.type === 'info' && <span style={{ color: 'var(--primary)' }}>ℹ</span>}
                        {toast.message}
                    </div>
                ))}
            </div>
        </StoreContext.Provider>
    );
};
// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) throw new Error('useStore must be used within a StoreProvider');
    return context;
};
