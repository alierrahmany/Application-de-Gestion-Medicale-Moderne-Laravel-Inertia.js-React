import AppLayout from '../../Layouts/AppLayout'
import { usePatient } from '../../contexts/PatientContext'
import { useState, useEffect } from 'react'
import { router, usePage } from '@inertiajs/react'

export default function EditPatient() {
  const { updatePatient, loading } = usePatient()
  const { props } = usePage()
  const patient = props.patient
  
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    medical_history: ''
  })

  useEffect(() => {
    if (patient) {
      setForm({
        name: patient.name,
        email: patient.email,
        phone: patient.phone,
        address: patient.address,
        medical_history: patient.medical_history || ''
      })
    }
  }, [patient])

  const handleSubmit = (e) => {
    e.preventDefault()
    updatePatient(patient.id, form)
  }

  if (!patient) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-600 mb-2">Patient non trouvé</div>
            <button 
              onClick={() => router.get('/patients')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md font-medium transition duration-200"
            >
              Retour à la liste
            </button>
          </div>
        </div>
      </AppLayout>
    )
  }

  return (
    <AppLayout>
      <div className="p-6 max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Modifier le Patient</h1>
          <button 
            onClick={() => router.get('/patients')}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md font-medium transition duration-200"
          >
            Retour
          </button>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom Complet</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Historique Médical</label>
              <textarea
                value={form.medical_history}
                onChange={(e) => setForm({ ...form, medical_history: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 min-h-[100px] resize-vertical"
                rows="4"
              />
            </div>
            
            <div className="flex gap-3 pt-4">
              <button 
                type="submit"
                disabled={loading}
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white py-2 px-4 rounded-md font-medium transition duration-200"
              >
                {loading ? 'Mise à jour...' : 'Modifier Patient'}
              </button>
              <button 
                type="button"
                onClick={() => router.get('/patients')}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-md font-medium transition duration-200"
              >
                Annuler
              </button>
            </div>
          </div>
        </form>
      </div>
    </AppLayout>
  )
}