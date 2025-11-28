import { createContext, useContext, useState, useEffect } from 'react'
import { router } from '@inertiajs/react'

const PatientContext = createContext()

export const usePatient = () => {
  const context = useContext(PatientContext)
  if (!context) {
    throw new Error('usePatient must be used within a PatientProvider')
  }
  return context
}

export const PatientProvider = ({ children, initialPatients = [] }) => {
  const [patients, setPatients] = useState(initialPatients)
  const [filteredPatients, setFilteredPatients] = useState(initialPatients)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)

  // Filter patients
  useEffect(() => {
    const filtered = patients.filter(patient =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm) ||
      patient.address.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredPatients(filtered)
  }, [searchTerm, patients])

  // Add patient
  const addPatient = (patientData) => {
    setLoading(true)
    router.post('/patients', patientData, {
      onSuccess: (page) => {
        setPatients(page.props.patients || [])
        setLoading(false)
      }
    })
  }

  // Update patient
  const updatePatient = (id, patientData) => {
    setLoading(true)
    router.put(`/patients/${id}`, patientData, {
      onSuccess: (page) => {
        setPatients(page.props.patients || [])
        setLoading(false)
      }
    })
  }

  // Delete patient
  const deletePatient = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce patient?')) {
      setLoading(true)
      router.delete(`/patients/${id}`, {
        onSuccess: (page) => {
          setPatients(page.props.patients || [])
          setLoading(false)
        }
      })
    }
  }

  const value = {
    patients: filteredPatients,
    allPatients: patients,
    loading,
    searchTerm,
    setSearchTerm,
    addPatient,
    updatePatient,
    deletePatient
  }

  return (
    <PatientContext.Provider value={value}>
      {children}
    </PatientContext.Provider>
  )
}