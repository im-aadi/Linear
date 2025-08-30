import React, { useState } from 'react'
import { 
  Plus, 
  Search, 
  Users, 
  MoreVertical, 
  Mail, 
  Phone,
  MapPin,
  Calendar,
  TrendingUp,
  Edit,
  Trash2,
  UserPlus,
  Settings,
  XCircle
} from 'lucide-react'

interface TeamMember {
  id: string
  name: string
  email: string
  role: string
  avatar: string
  department: string
  joinDate: string
  projects: number
  issues: number
  status: 'Active' | 'Away' | 'Offline'
}

interface Team {
  id: string
  name: string
  description: string
  members: TeamMember[]
  projectCount: number
  activeIssues: number
  completedIssues: number
  createdAt: string
}

const Teams = () => {
  const [teams, setTeams] = useState<Team[]>([
    {
      id: 'TEAM-001',
      name: 'Frontend Team',
      description: 'Responsible for user interface and user experience development',
      members: [
        {
          id: 'MEMBER-001',
          name: 'John Doe',
          email: 'john.doe@company.com',
          role: 'Senior Frontend Developer',
          avatar: 'JD',
          department: 'Engineering',
          joinDate: '2023-01-15',
          projects: 5,
          issues: 12,
          status: 'Active'
        },
        {
          id: 'MEMBER-002',
          name: 'Jane Smith',
          email: 'jane.smith@company.com',
          role: 'UI/UX Designer',
          avatar: 'JS',
          department: 'Design',
          joinDate: '2023-03-20',
          projects: 3,
          issues: 8,
          status: 'Active'
        }
      ],
      projectCount: 8,
      activeIssues: 15,
      completedIssues: 45,
      createdAt: '2023-01-01'
    },
    {
      id: 'TEAM-002',
      name: 'Backend Team',
      description: 'Handles server-side logic and database management',
      members: [
        {
          id: 'MEMBER-003',
          name: 'Mike Johnson',
          email: 'mike.johnson@company.com',
          role: 'Backend Developer',
          avatar: 'MJ',
          department: 'Engineering',
          joinDate: '2023-02-10',
          projects: 6,
          issues: 18,
          status: 'Active'
        }
      ],
      projectCount: 6,
      activeIssues: 22,
      completedIssues: 38,
      createdAt: '2023-01-01'
    },
    {
      id: 'TEAM-003',
      name: 'Mobile Team',
      description: 'Develops iOS and Android applications',
      members: [
        {
          id: 'MEMBER-004',
          name: 'Sarah Wilson',
          email: 'sarah.wilson@company.com',
          role: 'Mobile Developer',
          avatar: 'SW',
          department: 'Engineering',
          joinDate: '2023-04-05',
          projects: 4,
          issues: 10,
          status: 'Away'
        }
      ],
      projectCount: 4,
      activeIssues: 8,
      completedIssues: 25,
      createdAt: '2023-03-01'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [showNewTeamModal, setShowNewTeamModal] = useState(false)
  const [showNewMemberModal, setShowNewMemberModal] = useState(false)
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null)

  const filteredTeams = teams.filter(team => 
    team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    team.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Away': return 'bg-yellow-100 text-yellow-800'
      case 'Offline': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const handleDeleteTeam = (teamId: string) => {
    if (window.confirm('Are you sure you want to delete this team?')) {
      setTeams(teams.filter(t => t.id !== teamId))
    }
  }

  const handleDeleteMember = (teamId: string, memberId: string) => {
    if (window.confirm('Are you sure you want to remove this member from the team?')) {
      setTeams(teams.map(team => 
        team.id === teamId 
          ? { ...team, members: team.members.filter(m => m.id !== memberId) }
          : team
      ))
    }
  }

  const NewTeamModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-4">Create New Team</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Team Name</label>
            <input type="text" className="input" placeholder="Enter team name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea className="input" rows={3} placeholder="Enter team description"></textarea>
          </div>
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setShowNewTeamModal(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1">
              Create Team
            </button>
          </div>
        </form>
      </div>
    </div>
  )

  const NewMemberModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-4">Add New Member</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input type="text" className="input" placeholder="Enter member name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" className="input" placeholder="Enter email address" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
            <input type="text" className="input" placeholder="Enter role" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <input type="text" className="input" placeholder="Enter department" />
          </div>
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={() => setShowNewMemberModal(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary flex-1">
              Add Member
            </button>
          </div>
        </form>
      </div>
    </div>
  )

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Teams</h1>
          <p className="text-gray-600 mt-2">Manage your teams and team members</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowNewMemberModal(true)}
            className="btn-secondary flex items-center space-x-2"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Member</span>
          </button>
          <button
            onClick={() => setShowNewTeamModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>New Team</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="card mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search teams..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Teams Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTeams.map((team) => (
          <div key={team.id} className="card hover:shadow-lg transition-shadow duration-200">
            {/* Team Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{team.name}</h3>
                <p className="text-sm text-gray-600 mb-3">{team.description}</p>
              </div>
              <div className="relative">
                <button className="p-1 hover:bg-gray-100 rounded">
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Team Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary-600">{team.projectCount}</p>
                <p className="text-xs text-gray-500">Projects</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-600">{team.activeIssues}</p>
                <p className="text-xs text-gray-500">Active Issues</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">{team.completedIssues}</p>
                <p className="text-xs text-gray-500">Completed</p>
              </div>
            </div>

            {/* Team Members */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-gray-900">Team Members ({team.members.length})</h4>
                <button 
                  onClick={() => setSelectedTeam(team)}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  View All
                </button>
              </div>
              <div className="space-y-2">
                {team.members.slice(0, 3).map((member) => (
                  <div key={member.id} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-primary-700">{member.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{member.name}</p>
                      <p className="text-xs text-gray-500">{member.role}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(member.status)}`}>
                      {member.status}
                    </span>
                  </div>
                ))}
                {team.members.length > 3 && (
                  <div className="text-center py-2">
                    <span className="text-sm text-gray-500">+{team.members.length - 3} more members</span>
                  </div>
                )}
              </div>
            </div>

            {/* Team Actions */}
            <div className="flex items-center space-x-2 pt-4 border-t border-gray-100">
              <button className="flex-1 btn-secondary text-sm py-2">
                <Users className="w-4 h-4 mr-2" />
                Manage
              </button>
              <button className="flex-1 btn-secondary text-sm py-2">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </button>
              <button 
                onClick={() => handleDeleteTeam(team.id)}
                className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTeams.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No teams found</h3>
          <p className="text-gray-500 mb-4">Try adjusting your search criteria or create your first team</p>
          <button
            onClick={() => setShowNewTeamModal(true)}
            className="btn-primary"
          >
            Create your first team
          </button>
        </div>
      )}

      {/* Team Details Modal */}
      {selectedTeam && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">{selectedTeam.name} - Team Details</h3>
              <button 
                onClick={() => setSelectedTeam(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-4">Team Information</h4>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Description</p>
                    <p className="text-gray-900">{selectedTeam.description}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Created</p>
                    <p className="text-gray-900">{selectedTeam.createdAt}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Members</p>
                    <p className="text-gray-900">{selectedTeam.members.length}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-4">Team Members</h4>
                <div className="space-y-3">
                  {selectedTeam.members.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-primary-700">{member.avatar}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{member.name}</p>
                          <p className="text-sm text-gray-500">{member.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(member.status)}`}>
                          {member.status}
                        </span>
                        <button 
                          onClick={() => handleDeleteMember(selectedTeam.id, member.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {showNewTeamModal && <NewTeamModal />}
      {showNewMemberModal && <NewMemberModal />}
    </div>
  )
}

export default Teams
