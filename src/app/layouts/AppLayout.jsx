import { Outlet } from 'react-router-dom'
import Header from '../../components/common/Header'
import Footer from '../../components/common/Footer'

export default function AppLayout() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
