import { Shield, CheckCircle, AlertTriangle, Clock, TrendingUp, FileText, Cpu, Users, ArrowRight, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const stats = [
  { label: 'Active Projects', value: '3', change: '+1 this month', icon: FileText, color: 'text-sentriora-primary' },
  { label: 'Open Findings', value: '12', change: '3 critical, 5 high', icon: AlertTriangle, color: 'text-red-400' },
  { label: 'Resolved This Month', value: '28', change: '+15% vs last month', icon: CheckCircle, color: 'text-green-400' },
  { label: 'AI Analyses Used', value: '47/500', change: '9% of monthly quota', icon: Cpu, color: 'text-sentriora-secondary' },
]

const recentActivity = [
  { id: '1', type: 'finding_created', title: 'SQL Injection in User Search', project: 'Acme Web App', severity: 'critical', time: '2 hours ago' },
  { id: '2', type: 'finding_resolved', title: 'XSS in Comment Widget', project: 'Partner Portal', severity: 'high', time: '5 hours ago' },
  { id: '3', type: 'ai_analysis', title: 'Threat Model Generated', project: 'Payment API', severity: 'info', time: '1 day ago' },
  { id: '4', type: 'project_created', title: 'New Project: Mobile API', project: 'Mobile API v2', severity: 'info', time: '2 days ago' },
  { id: '5', type: 'verification', title: 'Retest Passed: Auth Bypass', project: 'Admin Dashboard', severity: 'success', time: '3 days ago' },
]

const quickActions = [
  { label: 'New Project', href: '/dashboard/metis', icon: Plus, primary: true },
  { label: 'Run AI Threat Model', href: '/dashboard/metis', icon: Cpu, primary: false },
  { label: 'Import Findings', href: '/dashboard/metis', icon: FileText, primary: false },
  { label: 'Generate Report', href: '/dashboard/metis', icon: FileText, primary: false },
]

export default function Overview() {
  const { user } = useAuth()

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="heading-2">Dashboard</h1>
          <p className="body-sm text-sentriora-muted mt-1">
            Welcome back, {user?.user_metadata?.full_name?.split(' ')[0] || 'there'}. Here's what's happening with your security program.
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/dashboard/metis" className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Project
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={stat.label} className="card animate-slide-up" style={{ animationDelay: `${i * 100}ms` }}>
            <div className="flex items-start justify-between">
              <div>
                <p className="body-sm text-sentriora-muted mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-sentriora-text">{stat.value}</p>
                <p className="body-sm text-sentriora-muted mt-1">{stat.change}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-sentriora-primary/10 flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="heading-3">Recent Activity</h2>
            <Link to="/dashboard/metis" className="link body-sm">View All</Link>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={activity.id} className="flex items-start gap-4 p-4 bg-sentriora-bg rounded-lg border border-sentriora-border hover:border-sentriora-primary/30 transition-colors animate-slide-up" style={{ animationDelay: `${i * 50}ms` }}>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  activity.severity === 'critical' ? 'bg-red-500/10 text-red-400' :
                  activity.severity === 'high' ? 'bg-orange-500/10 text-orange-400' :
                  activity.severity === 'success' ? 'bg-green-500/10 text-green-400' :
                  'bg-sentriora-primary/10 text-sentriora-primary'
                }`}>
                  {activity.type === 'finding_created' && <AlertTriangle className="w-5 h-5" />}
                  {activity.type === 'finding_resolved' && <CheckCircle className="w-5 h-5" />}
                  {activity.type === 'ai_analysis' && <Cpu className="w-5 h-5" />}
                  {activity.type === 'project_created' && <Plus className="w-5 h-5" />}
                  {activity.type === 'verification' && <Shield className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sentriora-text">{activity.title}</p>
                  <p className="body-sm text-sentriora-muted">{activity.project} • {activity.time}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  activity.severity === 'critical' ? 'bg-red-500/20 text-red-400' :
                  activity.severity === 'high' ? 'bg-orange-500/20 text-orange-400' :
                  activity.severity === 'success' ? 'bg-green-500/20 text-green-400' :
                  'bg-sentriora-primary/20 text-sentriora-primary'
                }`}>
                  {activity.severity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions & Project Summary */}
        <div className="space-y-6">
          <div className="card">
            <h2 className="heading-3 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action, i) => (
                <Link
                  key={action.label}
                  to={action.href}
                  className={`p-4 rounded-lg border transition-all text-center ${
                    action.primary
                      ? 'bg-sentriora-primary/10 border-sentriora-primary/30 text-sentriora-primary hover:bg-sentriora-primary hover:text-sentriora-bg'
                      : 'border-sentriora-border text-sentriora-text hover:border-sentriora-primary/50 hover:bg-sentriora-surface-hover'
                  }`}
                >
                  <action.icon className={`w-5 h-5 mx-auto mb-2 ${action.primary ? 'text-sentriora-primary' : 'text-sentriora-muted'}`} />
                  <p className="text-sm font-medium">{action.label}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="heading-3 mb-6">Project Health</h2>
            <div className="space-y-4">
              {[
                { name: 'Acme Web App', findings: 8, critical: 1, high: 3, lastScan: '2 hrs ago', status: 'active' },
                { name: 'Partner Portal', findings: 3, critical: 0, high: 1, lastScan: '1 day ago', status: 'active' },
                { name: 'Payment API', findings: 1, critical: 0, high: 0, lastScan: '3 days ago', status: 'monitoring' },
              ].map((project, i) => (
                <div key={project.name} className="p-4 bg-sentriora-bg rounded-lg border border-sentriora-border">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-sentriora-text">{project.name}</p>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                      project.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-sentriora-primary/20 text-sentriora-primary'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-sentriora-muted">
                    <span className="flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5" /> {project.critical} critical</span>
                    <span className="flex items-center gap-1"><AlertTriangle className="w-3.5 h-3.5 text-orange-400" /> {project.high} high</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {project.lastScan}</span>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/dashboard/metis" className="link body-sm block text-center mt-4">View All Projects</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
