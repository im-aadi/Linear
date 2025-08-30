import React from 'react'
import { 
  TrendingUp, 
  AlertCircle, 
  CheckCircle, 
  Clock, 
  Users,
  FolderOpen,
  Activity
} from 'lucide-react'

const Dashboard = () => {
  const stats = [
    { label: 'Total Issues', value: '24', icon: AlertCircle, color: 'text-red-500', bgColor: 'bg-red-50' },
    { label: 'Completed', value: '18', icon: CheckCircle, color: 'text-green-500', bgColor: 'bg-green-50' },
    { label: 'In Progress', value: '4', icon: Clock, color: 'text-yellow-500', bgColor: 'bg-yellow-50' },
    { label: 'Team Members', value: '8', icon: Users, color: 'text-blue-500', bgColor: 'bg-blue-50' },
  ]

  const recentIssues = [
    { id: 'ISSUE-001', title: 'Fix login authentication bug', status: 'In Progress', priority: 'High', assignee: 'John Doe' },
    { id: 'ISSUE-002', title: 'Update user profile page', status: 'Completed', priority: 'Medium', assignee: 'Jane Smith' },
    { id: 'ISSUE-003', title: 'Implement dark mode toggle', status: 'To Do', priority: 'Low', assignee: 'Mike Johnson' },
    { id: 'ISSUE-004', title: 'Optimize database queries', status: 'In Progress', priority: 'High', assignee: 'Sarah Wilson' },
  ]

  const projects = [
    { name: 'Website Redesign', progress: 75, team: 'Frontend Team', status: 'Active' },
    { name: 'Mobile App', progress: 45, team: 'Mobile Team', status: 'Active' },
    { name: 'API Integration', progress: 90, team: 'Backend Team', status: 'Active' },
  ]

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your projects.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Issues */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Issues</h2>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-4">
            {recentIssues.map((issue) => (
              <div key={issue.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-900">{issue.id}</span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      issue.status === 'Completed' ? 'bg-green-100 text-green-800' :
                      issue.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {issue.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{issue.title}</p>
                  <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                    <span>Priority: {issue.priority}</span>
                    <span>Assignee: {issue.assignee}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Progress */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Project Progress</h2>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-6">
            {projects.map((project, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{project.name}</h3>
                  <span className="text-sm text-gray-500">{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between mt-2 text-sm text-gray-500">
                  <span>{project.team}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    project.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="mt-8">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
            <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Activity className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900"><span className="font-medium">John Doe</span> updated issue <span className="font-medium">ISSUE-001</span></p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900"><span className="font-medium">Jane Smith</span> completed issue <span className="font-medium">ISSUE-002</span></p>
                <p className="text-xs text-gray-500">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <FolderOpen className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">New project <span className="font-medium">Mobile App</span> was created</p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
