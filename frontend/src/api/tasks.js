const BASE_URL = ''  // Vite proxy handles /add and /show in dev; set your backend URL here for production

export async function addTask(task) {
  const res = await fetch(`${BASE_URL}/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ task }),
  })

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Failed to add task')
  }

  return res.json()
}

export async function fetchTasks() {
  const res = await fetch(`${BASE_URL}/show`)

  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'Failed to fetch tasks')
  }

  return res.json()   // returns { tasks: [...], message: "..." }
}
