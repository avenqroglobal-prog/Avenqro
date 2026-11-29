import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

const isAdmin = /^\/admin\/?$/.test(window.location.pathname) || window.location.hash === '#admin'
const root = createRoot(document.getElementById('root'))

if (isAdmin) {
  // The admin panel (and Firebase) is only downloaded when someone opens /admin.
  Promise.all([import('./admin/Admin.jsx'), import('./admin/admin.css')]).then(([m]) => {
    document.title = 'Admin | Avenqro'
    root.render(<m.default />)
  })
} else {
  Promise.all([import('./App.jsx'), import('./remote.js')]).then(async ([app, remote]) => {
    await remote.loadRemoteContent()
    root.render(<React.StrictMode><app.default /></React.StrictMode>)
  })
}
