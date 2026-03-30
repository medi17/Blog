import { HandCoins, NotebookPen, StickyNote, Users, View } from 'lucide-react'


export default function DashboardHomePage() {
  const stats = [
    { label: 'Total Posts', value: '24', change: '+12%', icon: NotebookPen },
    { label: 'Page Views', value: '12.5K', change: '+8%', icon: View },
    { label: 'Users', value: '1,234', change: '+23%', icon: Users },
    { label: 'Revenue', value: '$5,678', change: '+15%', icon: HandCoins },
  ]

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Dashboard Overview</h2>
        <p className="text-gray-600">Welcome to your dashboard</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {

          const Icon = stat.icon

          return(
            <div key={stat.label} className="bg-gray-900 rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl"><Icon /></span>
                <span className="text-colorOne text-sm font-semibold">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
              <p className="text-gray-100 text-sm">{stat.label}</p>
            </div>)
          })}
      </div>

      {/* Recent Activity */}
      <div className="bg-gray-900 rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold">Recent Activity</h3>
        </div>
        <div className="p-6">
          <ul className="space-y-4">
            {[1, 2, 3, 4, 5].map((item) => (
              <li key={item} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">New post published</p>
                  <p className="text-sm text-gray-600">2 minutes ago</p>
                </div>
                <span className="text-gray-400"><StickyNote/></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}