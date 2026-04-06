import React, { useState } from 'react'
import TravelForm from './components/TravelForm'

export default function App() {
  const [plan, setPlan] = useState(null)

  return (
    <div className="min-h-screen" style={{ background: '#EEF4FB' }}>
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-3">
          <img src="/viajes_sin_gluten.png" alt="Gluten Free" className="w-20 h-20 object-contain" />
          <div>
            <h1 className="text-2xl font-bold leading-tight" style={{ color: '#2B9AF3' }}>Celia</h1>
            <p className="text-base text-gray-500">Guía turística sin gluten en Madrid</p>
          </div>
        </div>
      </header>

      {/* Hero banner */}
      <section className="text-white py-12 px-6 text-center" style={{ background: '#2B9AF3' }}>
        <h2 className="text-4xl font-extrabold mb-2">Descubre Madrid sin preocupaciones</h2>
        <p className="text-lg max-w-xl mx-auto" style={{ color: '#B8D0F0' }}>
          Itinerarios personalizados con gastronómia 100% seguras para celíacos.
        </p>
      </section>

      <main className="max-w-2xl mx-auto px-4 py-10">
        <TravelForm onPlanGenerated={(data) => setPlan(data)} />

        {plan && (
          <section className="mt-6 p-5 bg-white rounded-xl shadow" style={{ borderLeft: '4px solid #2B9AF3' }}>
            <h3 className="font-semibold text-lg mb-2" style={{ color: '#2B9AF3' }}>✅ Petición recibida</h3>
            <pre className="text-xs text-gray-600 bg-gray-50 p-3 rounded overflow-auto">{JSON.stringify(plan, null, 2)}</pre>
          </section>
        )}
      </main>

      <footer className="text-center text-xs text-gray-400 py-6" style={{ borderTop: '1px solid #D0DFF0' }}>
        Celia · celiacApp © {new Date().getFullYear()}
      </footer>
    </div>
  )
}
