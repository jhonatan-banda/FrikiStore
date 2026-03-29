import React from 'react';

const Terms: React.FC = () => {
    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
            <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1.5rem', textAlign: 'center' }}>Términos y Condiciones</h1>
            
            <div className="glass" style={{ padding: '2.5rem', borderRadius: '1.5rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.25rem' }}>1. Aceptación de los Términos</h3>
                <p style={{ marginBottom: '1.5rem' }}>
                    Al utilizar los servicios de FrikiStore, aceptas y te comprometes a cumplir con los presentes Términos y Condiciones. Si no estás de acuerdo, te pedimos no utilizar la plataforma.
                </p>

                <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.25rem' }}>2. Reclamos de Cartas</h3>
                <p style={{ marginBottom: '1.5rem' }}>
                    El sistema de reclamos es una solicitud formal de compra. Al dar clic en "Confirmar Reclamo", te comprometes a completar la adquisición del producto en caso de ser el primero en solicitarlo. El incumplimiento constante podría resultar en restricciones en tu perfil.
                </p>

                <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.25rem' }}>3. Precios y Disponibilidad</h3>
                <p style={{ marginBottom: '1.5rem' }}>
                    Todos los precios publicados están en la moneda estipulada (MXN/USD según indique). La disponibilidad de cada carta es única (1 pieza por publicación por lo general). La tienda se reserva el derecho de cancelar un reclamo si hubo algún error de inventario y se notificará al usuario.
                </p>

                <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.25rem' }}>4. Métodos de Entrega</h3>
                <p style={{ marginBottom: '1.5rem' }}>
                    Las cartas pueden ser envíadas a domicilio (costo extra a cubrir por el comprador), pueden quedarse en nuestro sistema de resguardo para ahorrar en envío, o bien entregarse personalmente en nuestras instalaciones físicas.
                </p>

                <h3 style={{ color: 'var(--primary)', marginBottom: '1rem', fontSize: '1.25rem' }}>5. Modificaciones</h3>
                <p>
                    Nos reservamos el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigor a partir de su publicación en este sitio web.
                </p>
            </div>
        </div>
    );
};

export default Terms;
