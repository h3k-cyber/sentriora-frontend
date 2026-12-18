export async function submitRequestAccess(data: {
  fullName: string
  email: string
  company: string
  role: string
  teamSize: string
  useCase: string
  description: string
}): Promise<{ id: string; status: string; createdAt: string }> {
  // Use the worker URL provided by agnal sir
  const API_BASE = 'https://sentriora-back.agnalxavierdas4.workers.dev'

  const response = await fetch(`${API_BASE}/api/request-access`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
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

  const response = await fetch(`${API_BASE}/api/enquiries`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || 'Failed to submit enquiry')
  }

  return response.json()
}