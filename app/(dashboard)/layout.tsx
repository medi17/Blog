import Sidebar from '@/components/dashboard/Sidebar'
import DashboardHeader from '@/components/dashboard/DashboardHeader'
import { getCurrentUser } from '../actions/auth'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <DashboardHeader user={user}/>
        <main className="p-6">{children}</main>
      </div>
    </div>
  )
}