import AppLayout from '../../Layouts/AppLayout'
import { router, usePage } from '@inertiajs/react'

export default function ShowPatient() {
  const { props } = usePage()
  const patient = props.patient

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
      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Détails du Patient</h1>
          <div className="flex gap-3">
            <button 
              onClick={() => router.get(`/patients/${patient.id}/edit`)}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium transition duration-200"
            >
              Modifier
            </button>
            <button 
              onClick={() => router.get('/patients')}
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md font-medium transition duration-200"
            >
              Retour
            </button>
          </div>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-semibold text-indigo-600 mb-4 pb-2 border-b border-gray-200">
                Informations Personnelles
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="font-medium text-gray-700">Nom:</span>
                  <p className="text-gray-900 mt-1">{patient.name}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Email:</span>
                  <p className="text-gray-900 mt-1">{patient.email}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Téléphone:</span>
                  <p className="text-gray-900 mt-1">{patient.phone}</p>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-indigo-600 mb-4 pb-2 border-b border-gray-200">
                Adresse
              </h3>
              <p className="text-gray-900">{patient.address}</p>
            </div>
          </div>

          {patient.medical_history && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-indigo-600 mb-4 pb-2 border-b border-gray-200">
                Historique Médical
              </h3>
              <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-indigo-500">
                <p className="text-gray-700 whitespace-pre-wrap">{patient.medical_history}</p>
              </div>
            </div>
          )}

          <div className="pt-6 mt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <span className="font-medium">Date de création:</span>
                <p className="mt-1">{new Date(patient.created_at).toLocaleDateString('fr-FR')}</p>
              </div>
              <div>
                <span className="font-medium">Dernière modification:</span>
                <p className="mt-1">{new Date(patient.updated_at).toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}