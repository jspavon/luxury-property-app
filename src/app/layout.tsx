'use client' // ← Agregar esto al inicio

import { Inter } from 'next/font/google'
import './globals.css'
import { store } from './store'
import { Provider } from 'react-redux'
import AuthInitializer from './components/AuthInitializer'

const inter = Inter({ subsets: ['latin'] })


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
<html lang="en">
      <head>
        <title>Luxury Property App</title>
        <meta name="description" content="Aplicación de propiedades de lujo" />
      </head>
      <body className={inter.className}>
        <Provider store={store}>
          <AuthInitializer />
          {children}
        </Provider>
      </body>
    </html>
  )
}