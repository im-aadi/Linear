import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  User, 
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle,
  Edit,
  Trash2,
  Eye
} from 'lucide-react'

interface Issue {
  id: string
  title: string
  description: string
  status: 'To Do' | 'In Progress' | 'In Review' | 'Done'
  priority: 'High' | 'Medium' | 'Low'
  assignee: string
  project: string
  createdAt: string
  dueDate: string
  type: 'Bug' | 'Feature' | 'Task' | 'Improvement'
}

const Issues = () => {
  const [issues, setIssues] = useState<Issue[]>([
    {
      id: 'ISSUE-001',
      title: 'Fix login authentication bug',
      description: 'Users are unable to log in with correct credentials',
      status: 'In Progress',
      priority: 'High',
      assignee: 'John Doe',
      project: 'Website Redesign',
      createdAt: '2024-01-15',
      dueDate: '2024-01-25',
      type: 'Bug'
    },
    {
      id: 'ISSUE-002',
      title: 'Update user profile page',
      description: 'Redesign the user profile page with new UI components',
      status: 'Done',
      priority: 'Medium',
      assignee: 'Jane Smith',
      project: 'Website Redesign',
      createdAt: '2024-01-10',
      dueDate: '2024-01-20',
      type: 'Feature'
    },
    {
      id: 'ISSUE-003',
      title: 'Implement dark mode toggle',
      description: 'Add dark mode support across the application',
      status: 'To Do',
      priority: 'Low',
      assignee: 'Mike Johnson',
      project: 'Website Redesign',
      createdAt: '2024-01-20',
      dueDate: '2024-02-10',
      type: 'Feature'
    },
    {
      id: 'ISSUE-004',
      title: 'Optimize database queries',
      description: 'Improve performance of slow database queries',
      status: 'In Review',
      priority: 'High',
      assignee: 'Sarah Wilson',
      project: 'API Integration',
      createdAt: '2024-01-18',
      dueDate: '2024-01-30',
      type: 'Improvement'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [priorityFilter, setPriorityFilter] = useState<string>('All')
  const [showNewIssueModal, setShowNewIssueModal] = useState(false)
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('kanban')

  const statuses = ['To Do', 'In Progress', 'In Review', 'Done']
  
  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'All' || issue.status === statusFilter
    const matchesPriority = priorityFilter === 'All' || issue.priority === priorityFilter
    return matchesSearch && matchesStatus && matchesPriority
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'To Do': return 'bg-gray-100 text-gray-800'
      case 'In Progress': return 'bg-blue-100 text-blue-800'
      case 'In Review': return 'bg-yellow-100 text-yellow-800'
      case 'Done': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800'
      case 'Medium': return 'bg-yellow-100 text-yellow-800'
      case 'Low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Bug': return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'Feature': return <Plus className="w-4 h-4 text-blue-500" />
      case 'Task': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'Improvement': return <Clock className="w-4 h-4 text-purple-500" />
      default: return <AlertCircle className="w-4 h-4 text-gray-500" />
    }
  }

  const handleStatusChange = (issueId: string, newStatus: string) => {
    setIssues(issues.map(issue => 
      issue.id === issueId ? { ...issue, status: newStatus as Issue['status'] } : issue
    ))
  }

  const handleDeleteIssue = (issueId: string) => {
    if (window.confirm('Are you sure you want to delete this issue?')) {
      setIssues(issues.filter(i => i.id !== issueId))
    }
  }

  const NewIssueModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-4">Create New Issue</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Issue Title</label>
            <input type="text" className="input" placeholder="Enter issue title" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea className="input" rows={3} placeholder="Enter issue description"></textarea>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select className="input">
                <option>Bug</option>
                <option>Feature</option>
                <option>Task</option>
                <option>Improvement</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select className="input">
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select className="input">
                <option>To Do</option>
                <option>In Progress</option>
                <option>In Review</option>
                <option>Done</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
              <input type="text" className="input" placeholder="Enter assignee" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Project</label>
            <input type="text" className="input" placeholder="Enter project name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
            <input type="date" className="input" />
          </div>
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setShowNewIssueModal(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1">
              Create Issue
            </button>
          </div>
        </form>
      </div>
    </div>
  )

  const IssueCard = ({ issue }: { issue: Issue }) => (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          {getTypeIcon(issue.type)}
          <span className="text-sm font-medium text-gray-900">{issue.id}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(issue.priority)}`}>
            {issue.priority}
          </span>
          <button className="p-1 hover:bg-gray-100 rounded">
            <MoreVertical className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
      
      <h4 className="font-medium text-gray-900 mb-2 line-clamp-2">{issue.title}</h4>
      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{issue.description}</p>
      
      <div className="space-y-2 mb-3">
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <User className="w-4 h-4" />
          <span>{issue.assignee}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Calendar className="w-4 h-4" />
          <span>Due: {issue.dueDate}</span>
        </div>
      </div>
      
      <div className="flex items-center space-x-2 pt-3 border-t border-gray-100">
        <button className="flex-1 btn-secondary text-sm py-2">
          <Eye className="w-4 h-4 mr-2" />
          View
        </button>
        <button className="flex-1 btn-secondary text-sm py-2">
          <Edit className="w-4 h-4 mr-2" />
          Edit
        </button>
        <button 
          onClick={() => handleDeleteIssue(issue.id)}
          className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Issues</h1>
          <p className="text-gray-600 mt-2">Track and manage project issues</p>
        </div>
        <button
          onClick={() => setShowNewIssueModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>New Issue</span>
        </button>
      </div>

      {/* Filters and Search */}
      <div className="card mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search issues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="All">All Status</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="All">All Priority</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <div className="flex border border-gray-300 rounded-lg">
              <button
                onClick={() => setViewMode('list')}
                className={`px-3 py-2 text-sm font-medium ${
                  viewMode === 'list' 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                List
              </button>
              <button
                onClick={() => setViewMode('kanban')}
                className={`px-3 py-2 text-sm font-medium ${
                  viewMode === 'kanban' 
                    ? 'bg-primary-600 text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                Kanban
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      {viewMode === 'kanban' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statuses.map(status => (
            <div key={status} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">{status}</h3>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-sm">
                  {filteredIssues.filter(issue => issue.status === status).length}
                </span>
              </div>
              <div className="space-y-3">
                {filteredIssues
                  .filter(issue => issue.status === status)
                  .map(issue => (
                    <div key={issue.id} className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-900">{issue.id}</span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(issue.priority)}`}>
                          {issue.priority}
                        </span>
                      </div>
                      <h4 className="font-medium text-gray-900 mb-2 text-sm line-clamp-2">{issue.title}</h4>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{issue.assignee}</span>
                        <span>{issue.dueDate}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {filteredIssues.map(issue => (
            <div key={issue.id} className="card">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    {getTypeIcon(issue.type)}
                    <span className="font-medium text-gray-900">{issue.id}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{issue.title}</h4>
                    <p className="text-sm text-gray-600">{issue.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(issue.status)}`}>
                    {issue.status}
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(issue.priority)}`}>
                    {issue.priority}
                  </span>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <User className="w-4 h-4" />
                    <span>{issue.assignee}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>{issue.dueDate}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="btn-secondary text-sm py-2 px-3">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </button>
                    <button className="btn-secondary text-sm py-2 px-3">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteIssue(issue.id)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredIssues.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No issues found</h3>
          <p className="text-gray-500 mb-4">Try adjusting your search or filter criteria</p>
          <button
            onClick={() => setShowNewIssueModal(true)}
            className="btn-primary"
          >
            Create your first issue
          </button>
        </div>
      )}

      {/* New Issue Modal */}
      {showNewIssueModal && <NewIssueModal />}
    </div>
  )
}

export default Issues
