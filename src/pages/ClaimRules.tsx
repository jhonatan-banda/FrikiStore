import React from 'react';
import { CreditCard, Landmark, Store, PackageCheck, ArchiveRestore } from 'lucide-react';

const ClaimRules: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
            <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', textAlign: 'center' }}>
                ¿Qué sigue después de reclamar?
            </h1>
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '3rem', fontSize: '1.1rem' }}>
                Conoce el proceso, métodos de pago y opciones de entrega.
            </p>

            <div className="glass" style={{ padding: '2.5rem', borderRadius: '1.5rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    1. Verificación del Reclamo
                </h2>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: 'var(--text-main)', marginBottom: '1rem' }}>
                    Al confirmar tu reclamo, deberás esperar de <strong>1 a 2 días</strong> para verificar si conseguiste la carta.
                    Las cartas son únicas, por lo que el primer usuario en reclamar o confirmar el proceso recibe la prioridad.
                    Nos contactaremos contigo vía WhatsApp para confirmar el status de tu compra.
                </p>
            </div>

            <div className="glass" style={{ padding: '2.5rem', borderRadius: '1.5rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    2. Métodos de Pago
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                    {/* Tarjeta / Mercado Pago */}
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                            <CreditCard size={24} />
                            <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Mercado Pago</h3>
                        </div>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
                            Puedes realizar el pago con tu tarjeta de crédito y diferir tu compra a meses. Esto a través de un link de Mercado Pago que puedes solicitarnos.
                        </p>
                    </div>

                    {/* Transferencia */}
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                            <Landmark size={24} />
                            <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Transferencia BBVA</h3>
                        </div>
                        <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                            <p style={{ marginBottom: '0.5rem' }}><strong>Cuenta CLABE:</strong> <span style={{ color: 'var(--primary)', letterSpacing: '1px' }}>012 180 01569152134 1</span></p>
                            <p style={{ marginBottom: '0.5rem' }}><strong>Banco:</strong> BBVA</p>
                            <p style={{ marginBottom: '0.5rem' }}><strong>A nombre de:</strong> Nestor González Avila</p>
                            <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                                * Favor de poner tu nombre en el concepto para reconocer la operación.
                            </div>
                        </div>
                    </div>

                    {/* Efectivo en Tienda */}
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', color: 'var(--primary)' }}>
                            <Store size={24} />
                            <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>Efectivo</h3>
                        </div>
                        <p style={{ color: 'var(--text-muted)' }}>
                            También puedes concretar tu compra pagando en efectivo directamente en nuestra sucursal al recoger tu carta.
                        </p>
                    </div>
                </div>
            </div>

            <div className="glass" style={{ padding: '2.5rem', borderRadius: '1.5rem' }}>
                <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
                    3. Opciones de Entrega
                </h2>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '1.5rem' }}>
                    Al momento de contactarte, es importante saber cuál será tu método de entrega preferido:
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.02)', padding: '1rem 1.5rem', borderRadius: '0.75rem' }}>
                        <Store color="var(--primary)" size={24} />
                        <div>
                            <strong style={{ display: 'block', fontSize: '1.1rem', color: '#fff' }}>Entrega Personal</strong>
                            <span style={{ color: 'var(--text-muted)' }}>Pasa personalmente a recibir. Estamos ubicados en <strong>Plaza del Sol, PlayCenter local B-17</strong>.</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.02)', padding: '1rem 1.5rem', borderRadius: '0.75rem' }}>
                        <PackageCheck color="var(--primary)" size={24} />
                        <div>
                            <strong style={{ display: 'block', fontSize: '1.1rem', color: '#fff' }}>Envío</strong>
                            <span style={{ color: 'var(--text-muted)' }}>Te enviamos la carta empacada de forma segura por paquetería a tu domicilio.</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(255,255,255,0.02)', padding: '1rem 1.5rem', borderRadius: '0.75rem' }}>
                        <ArchiveRestore color="var(--primary)" size={24} />
                        <div>
                            <strong style={{ display: 'block', fontSize: '1.1rem', color: '#fff' }}>Resguardo</strong>
                            <span style={{ color: 'var(--text-muted)' }}>-Podemos guardar tus cartas recién compradas y enviarlas juntas después para que ahorres costos de envío.</span>
                            <br />
                            <span style={{ color: 'var(--text-muted)' }}>-El resguardo es máximo por 60 días después de haber ganado el reclamo.</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ClaimRules;
