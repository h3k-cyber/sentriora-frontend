const API_BASE = 'https://sentriora-back.agnalxavierdas4.workers.dev'

// Generate proper UUID v4
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16)
  })
}

export async function submitRequestAccess(data: {
  fullName: string
  email: string
  company: string
  role: string
  teamSize: string
  useCase: string
  description: string
}) {
  const uuid = generateUUID()

  const record = {
    id: uuid,
    // Map to exact database column names
    full_name: data.fullName,
    email: data.email,
    organization: data.company,
    role: data.role,
    reason: data.description,
    status: 'pending',  // correct enum value for beta_requests table
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }

  const response = await fetch(`${API_BASE}/api/request-access`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(record),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Failed to submit request')
  }

  return response.json()
}

export async function submitEnquiry(data: {
  contactType: string
  fullName: string
  email: string
  company?: string
  message: string
}): Promise<{ id: string; status: string; messageCount: number }> {
  const API_BASE = 'https://sentriora-back.agnalxavierdas4.workers.dev'

  const record = {
    id: generateUUID(),
    // Map to exact database column names
    full_name: data.fullName,
    email: data.email,
    organization: data.company || '',
    reason: data.message,
    status: 'open',
    priority: data.contactType === 'enterprise' ? 'high' : 'medium',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }

  const response = await fetch(`${API_BASE}/api/enquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(record),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Failed to submit enquiry')
  }

  return response.json()
}