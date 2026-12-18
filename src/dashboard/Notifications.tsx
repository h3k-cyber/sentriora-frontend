import { useState } from 'react'
import { Bell, CheckCircle, Filter, X, AlertTriangle, Cpu, FileText, UserPlus, Shield, Clock } from 'lucide-react'

const allNotifications = [
  { id: '1', type: 'finding_critical', title: 'Critical Finding: SQL Injection', project: 'Acme Web App', message: 'New critical finding created in User Search endpoint', time: '2 hours ago', read: false, severity: 'critical' },
  { id: '2', type: 'finding_high', title: 'High Finding: XSS in Comments', project: 'Partner Portal', message: 'XSS vulnerability confirmed in comment widget', time: '5 hours ago', read: false, severity: 'high' },
  { id: '3', type: 'ai_complete', title: 'AI Threat Model Complete', project: 'Payment API', message: 'Threat model generated with 12 attack paths identified', time: '1 day ago', read: true, severity: 'info' },
  { id: '4', type: 'report_ready', title: 'Assessment Report Ready', project: 'Admin Dashboard', message: 'Q4 2025 assessment report is available for download', time: '2 days ago', read: true, severity: 'info' },
  { id: '5', type: 'verification_passed', title: 'Retest Passed', project: 'Admin Dashboard', message: 'Auth bypass finding verified as remediated', time: '3 days ago', read: true, severity: 'success' },
  { id: '6', type: 'team_invite', title: 'Team Invitation', project: 'Sentriora', message: 'John Doe invited you to join Acme Security workspace', time: '4 days ago', read: true, severity: 'info' },
  { id: '7', type: 'finding_medium', title: 'Medium Finding: Info Disclosure', project: 'Mobile API v2', message: 'Stack trace exposure in error handling', time: '5 days ago', read: true, severity: 'medium' },
  { id: '8', type: 'scan_complete', title: 'Automated Scan Complete', project: 'Acme Web App', message: 'Weekly scan completed - 3 new findings, 1 resolved', time: '1 week ago', read: true, severity: 'info' },
  { id: '9', type: 'subscription', title: 'Subscription Renewal', project: 'Sentriora', message: 'Your Professional plan will renew in 7 days', time: '1 week ago', read: true, severity: 'info' },
  { id: '10', type: 'maintenance', title: 'Scheduled Maintenance', project: 'Sentriora Platform', message: 'Platform maintenance scheduled for Sunday 2-4 AM UTC', time: '2 weeks ago', read: true, severity: 'info' },
]

const typeFilters = [
  { value: 'all', label: 'All', count: allNotifications.length },
  { value: 'unread', label: 'Unread', count: allNotifications.filter(n => !n.read).length },
  { value: 'findings', label: 'Findings', count: allNotifications.filter(n => n.type.startsWith('finding')).length },
  { value: 'ai', label: 'AI Analyses', count: allNotifications.filter(n => n.type === 'ai_complete').length },
  { value: 'reports', label: 'Reports', count: allNotifications.filter(n => n.type === 'report_ready').length },
  { value: 'team', label: 'Team', count: allNotifications.filter(n => n.type === 'team_invite').length },
]

export default function Notifications() {
  const [filter, setFilter] = useState<'all' | 'unread' | 'findings' | 'ai' | 'reports' | 'team'>('all')
  const [notifications, setNotifications] = useState(allNotifications)

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'all') return true
    if (filter === 'unread') return !n.read
    if (filter === 'findings') return n.type.startsWith('finding')
    return n.type === filter
  })

  const unreadCount = notifications.filter(n => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const getIcon = (type: string) => {
    switch (type) {
      case 'finding_critical': return <AlertTriangle className="w-5 h-5 text-red-400" />
      case 'finding_high': return <AlertTriangle className="w-5 h-5 text-orange-400" />
      case 'finding_medium': return <AlertTriangle className="w-5 h-5 text-yellow-400" />
      case 'ai_complete': return <Cpu className="w-5 h-5 text-sentriora-secondary" />
      case 'report_ready': return <FileText className="w-5 h-5 text-sentriora-primary" />
      case 'verification_passed': return <Shield className="w-5 h-5 text-green-400" />
      case 'team_invite': return <UserPlus className="w-5 h-5 text-sentriora-primary" />
      case 'scan_complete': return <Shield className="w-5 h-5 text-sentriora-muted" />
      case 'subscription': return <Shield className="w-5 h-5 text-sentriora-muted" />
      case 'maintenance': return <Clock className="w-5 h-5 text-sentriora-muted" />
      default: return <Bell className="w-5 h-5 text-sentriora-muted" />
    }
  }

  const getSeverityBadge = (severity: string) => {
    const styles: Record<string, string> = {
      critical: 'bg-red-500/20 text-red-400',
      high: 'bg-orange-500/20 text-orange-400',
      medium: 'bg-yellow-500/20 text-yellow-400',
      info: 'bg-sentriora-primary/20 text-sentriora-primary',
      success: 'bg-green-500/20 text-green-400',
    }
    return styles[severity] || 'bg-sentriora-border text-sentriora-muted'
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="heading-2">Notifications</h1>
          <p className="body-sm text-sentriora-muted mt-1">Stay updated on your security program activity</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="btn-ghost text-sm flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            Mark all as read ({unreadCount})
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Notification filters">
          {typeFilters.map((f) => (
            <button
              key={f.value}
              role="tab"
              aria-selected={filter === f.value}
              onClick={() => setFilter(f.value as typeof filter)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                filter === f.value
                  ? 'bg-sentriora-primary text-sentriora-bg'
                  : 'bg-sentriora-surface text-sentriora-muted hover:text-sentriora-text hover:bg-sentriora-surface-hover'
              }`}
            >
              {f.label}
              {f.count > 0 && (
                <span className={`ml-2 px-1.5 py-0.5 text-xs rounded-full ${
                  filter === f.value ? 'bg-sentriora-bg text-sentriora-primary' : 'bg-sentriora-border text-sentriora-muted'
                }`}>
                  {f.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      <div className="card overflow-hidden">
        {filteredNotifications.length === 0 ? (
          <div className="p-12 text-center">
            <Bell className="w-12 h-12 text-sentriora-muted mx-auto mb-4" />
            <h3 className="heading-3 mb-2">No notifications</h3>
            <p className="body-sm text-sentriora-muted">You're all caught up!</p>
          </div>
        ) : (
          <ul className="divide-y divide-sentriora-border" role="list" aria-label="Notifications">
            {filteredNotifications.map((notification, i) => (
              <li
                key={notification.id}
                className={`p-4 hover:bg-sentriora-bg/50 transition-colors ${
                  !notification.read ? 'bg-sentriora-primary/5' : ''
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    notification.severity === 'critical' ? 'bg-red-500/10' :
                    notification.severity === 'high' ? 'bg-orange-500/10' :
                    notification.severity === 'success' ? 'bg-green-500/10' :
                    'bg-sentriora-primary/10'
                  }`}>
                    {getIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-medium text-sentriora-text">{notification.title}</h4>
                        <p className="body-sm text-sentriora-muted mt-1">{notification.message}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="body-sm text-sentriora-muted">{notification.project}</span>
                          <span className="body-sm text-sentriora-muted">{notification.time}</span>
                          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getSeverityBadge(notification.severity)}`}>
                            {notification.severity}
                          </span>
                        </div>
                      </div>
                      {!notification.read && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="p-1.5 text-sentriora-muted hover:text-sentriora-primary hover:bg-sentriora-primary/10 rounded transition-colors flex-shrink-0"
                          aria-label="Mark as read"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {filteredNotifications.length > 0 && (
          <div className="p-4 border-t border-sentriora-border">
            <button className="btn-secondary w-full">Load More</button>
          </div>
        )}
      </div>
    </div>
  )
}
