import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './contexts/AuthContext'
import { PatientProvider } from './contexts/PatientContext'

createInertiaApp({
  resolve: name => {
    const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true })
    return pages[`./Pages/${name}.jsx`]
  },
  setup({ el, App, props }) {
    const initialUser = props.initialPage?.props?.auth?.user || null
    const initialPatients = props.initialPage?.props?.patients || []
    
    createRoot(el).render(
      <AuthProvider initialUser={initialUser}>
        <PatientProvider initialPatients={initialPatients}>
          <App {...props} />
        </PatientProvider>
      </AuthProvider>
    )
  },
})