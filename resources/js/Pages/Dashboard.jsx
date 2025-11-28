// resources/js/Pages/Dashboard.jsx
import AppLayout from '../Layouts/AppLayout'
import { Link } from '@inertiajs/react'

export default function Dashboard({ totalPatients }) {
  return (
    <AppLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Tableau de Bord</h1>
        
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <p className="text-lg mb-4">Total patients: <strong>{totalPatients}</strong></p>
          <Link 
            href="/patients"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Voir tous les patients
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}