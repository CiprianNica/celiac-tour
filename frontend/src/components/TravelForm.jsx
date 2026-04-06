import React, { useState } from 'react';

const TravelForm = ({ onPlanGenerated }) => {
    const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    adults: 2,
    children: 0,
    budget: 'medium',
    interests: []
    });

    const handleSubmit = async (e) => {
    e.preventDefault();
    // Aquí es donde enviaremos los datos al celiac_backend
    console.log('Enviando a Celia:', formData);
    // Simulación de llamada a la API
    onPlanGenerated(formData);
    };

    return (
    <div className="bg-blue-100 rounded-2xl shadow-lg p-8 space-y-6">
        <div>
            <h2 className="text-2xl font-bold" style={{ color: '#2B9AF3' }}>Planea tu viaje</h2>
            <p className="text-base text-gray-500 mt-1">Cuéntanos cómo es tu viaje y Celia diseñará tu itinerario.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
            {/* Fechas */}
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">Llegada</label>
                <input
                type="date"
                required
                className="w-full rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm focus:outline-none focus:ring-2"
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
            </div>
            <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Salida</label>
            <input
                type="date"
                required
                className="w-full rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
            </div>
        </div>

        {/* Viajeros */}
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">👤 Adultos</label>
                <input
                type="number"
                min="1"
                className="w-full rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                value={formData.adults}
                onChange={(e) => setFormData({ ...formData, adults: parseInt(e.target.value, 10) || 1 })}
                />
            </div>
            <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">🧒 Niños</label>
            <input
                type="number"
                min="0"
                className="w-full rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                value={formData.children}
                onChange={(e) => setFormData({ ...formData, children: parseInt(e.target.value, 10) || 0 })}
                />
            </div>
        </div>

        {/* Presupuesto */}
        <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">Presupuesto</label>
            <select
                className="w-full rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                >
                <option value="low">Económico</option>
                <option value="medium">Moderado</option>
                <option value="high">Premium</option>
            </select>
        </div>

        <button
            type="submit"
            className="w-full py-3 px-4 text-white font-bold rounded-xl transition-colors text-base shadow-sm"
            style={{ background: '#2B9AF3' }}
            onMouseOver={e => e.currentTarget.style.background = '#4AB3FF'}
            onMouseOut={e => e.currentTarget.style.background = '#2B9AF3'}
        >
        Generar mi Itinerario Seguro
        </button>
        </form>
    </div>
    );
};

export default TravelForm;
