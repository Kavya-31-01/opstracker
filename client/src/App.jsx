
import { useState, useEffect, useCallback } from 'react'
import './App.css'

function App() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // Form states
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState("Medium")
  const [assignedTo, setAssignedTo] = useState("")

  // Submission states
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState("")
  // Edit issue states
const [editId, setEditId] = useState(null)
const [editTitle, setEditTitle] = useState("")
const [editDescription, setEditDescription] = useState("")
const [editPriority, setEditPriority] = useState("Medium")
const [editStatus, setEditStatus] = useState("Open")
const [editAssignedTo, setEditAssignedTo] = useState("")
// Search and filter states
const [searchTerm, setSearchTerm] = useState("")
const [statusFilter, setStatusFilter] = useState("All")
const [priorityFilter, setPriorityFilter] = useState("All")

  // Fetch issues from backend
  const fetchIssues = useCallback(async () => {
    try {
      const response = await fetch("https://opstrack-g8mi.onrender.com/api/issues")

      if (!response.ok) {
        throw new Error("Failed to fetch issues")
      }

      const data = await response.json()
      setIssues(data)
      setError("")

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchIssues()
  }, [fetchIssues])

  // Create a new issue
  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")

    if (!title.trim() || !description.trim()) {
      setMessage("Please enter both title and description.")
      return
    }

    try {
      setSubmitting(true)

      const response = await fetch("https://opstrack-g8mi.onrender.com/api/issues", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          priority,
          assignedTo: assignedTo.trim() || "Unassigned"
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to create issue")
      }

      setMessage("Issue created successfully!")

      // Clear form after successful creation
      setTitle("")
      setDescription("")
      setPriority("Medium")
      setAssignedTo("")

      // Refresh issue list and dashboard statistics
      await fetchIssues()

    } catch (err) {
      setMessage(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  // Load selected issue details into edit form
  const handleEdit = (issue) => {
    setEditId(issue._id)
    setEditTitle(issue.title)
    setEditDescription(issue.description)
    setEditPriority(issue.priority)
    setEditStatus(issue.status)
    setEditAssignedTo(issue.assignedTo || "")
    setMessage("")
  }

  // Save updated issue
  const handleUpdate = async (e) => {
    e.preventDefault()
    setMessage("")

    if (!editTitle.trim() || !editDescription.trim()) {
      setMessage("Title and description are required.")
      return
    }

    try {
      setSubmitting(true)

      const response = await fetch(
        `https://opstrack-g8mi.onrender.com/api/issues/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title: editTitle.trim(),
            description: editDescription.trim(),
            priority: editPriority,
            status: editStatus,
            assignedTo: editAssignedTo.trim() || "Unassigned"
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Failed to update issue")
      }

      setMessage("Issue updated successfully!")
      setEditId(null)

      await fetchIssues()

    } catch (err) {
      setMessage(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  // Cancel editing
  const handleCancelEdit = () => {
    setEditId(null)
    setMessage("")
  }

// Delete an existing issue
const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this issue?"
  )

  if (!confirmDelete) {
    return
  }

  try {
    setSubmitting(true)
    setMessage("")

    const response = await fetch(
      `https://opstrack-g8mi.onrender.com/api/issues/${id}`,
      {
        method: "DELETE"
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "Failed to delete issue")
    }

    setMessage("Issue deleted successfully!")

    if (editId === id) {
      setEditId(null)
    }

    await fetchIssues()

  } catch (err) {
    setMessage(err.message)
  } finally {
    setSubmitting(false)
  }
}

  // Search and filter issues
  const filteredIssues = issues.filter((issue) => {
    const matchesSearch = issue.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === "All" || issue.status === statusFilter

    const matchesPriority =
      priorityFilter === "All" || issue.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  // Calculate dashboard statistics
  const totalIssues = issues.length

  const openIssues = issues.filter(
    issue => issue.status === "Open"
  ).length

  const inProgressIssues = issues.filter(
    issue => issue.status === "In Progress"
  ).length

  const resolvedIssues = issues.filter(
    issue => issue.status === "Resolved"
  ).length

  return (
    <div className="app">
      <h1>OpsTrack</h1>
      <p>Issue Tracking and Workflow Management System</p>

      <div className="dashboard">
        <div className="stat-card">
          <h3>Total Issues</h3>
          <h2>{totalIssues}</h2>
        </div>

        <div className="stat-card">
          <h3>Open Issues</h3>
          <h2>{openIssues}</h2>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <h2>{inProgressIssues}</h2>
        </div>

        <div className="stat-card">
          <h3>Resolved</h3>
          <h2>{resolvedIssues}</h2>
        </div>
      </div>

      <h2>Create New Issue</h2>

      <form className="issue-form" onSubmit={handleSubmit}>
        <label>Issue Title *</label>
        <input
          type="text"
          placeholder="Enter issue title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Description *</label>
        <textarea
          placeholder="Describe the issue"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <label>Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <label>Assigned To</label>
        <input
          type="text"
          placeholder="Enter assignee name (optional)"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Creating..." : "Create Issue"}
        </button>

        {message && <p className="form-message">{message}</p>}
            </form>

      {/* Edit Issue Form */}
      {editId && (
        <form className="issue-form" onSubmit={handleUpdate}>
          <h2>Edit Issue</h2>

          <label>Issue Title *</label>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            required
          />

          <label>Description *</label>
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            required
          />

          <label>Priority</label>
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          <label>Status</label>
          <select
            value={editStatus}
            onChange={(e) => setEditStatus(e.target.value)}
          >
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          <label>Assigned To</label>
          <input
            type="text"
            value={editAssignedTo}
            onChange={(e) => setEditAssignedTo(e.target.value)}
          />

          <button type="submit" disabled={submitting}>
            {submitting ? "Updating..." : "Update Issue"}
          </button>

          <button type="button" onClick={handleCancelEdit}>
            Cancel
          </button>
        </form>
      )}

      <h2>Issues</h2>

<div className="filter-container">

  <input
    type="text"
    placeholder="Search issues by title..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="All">All Statuses</option>
    <option value="Open">Open</option>
    <option value="In Progress">In Progress</option>
    <option value="Resolved">Resolved</option>
  </select>

  <select
    value={priorityFilter}
    onChange={(e) => setPriorityFilter(e.target.value)}
  >
    <option value="All">All Priorities</option>
    <option value="Low">Low</option>
    <option value="Medium">Medium</option>
    <option value="High">High</option>
  </select>

  <button
    type="button"
    onClick={() => {
      setSearchTerm("")
      setStatusFilter("All")
      setPriorityFilter("All")
    }}
  >
    Reset Filters
  </button>

</div>


      {loading ? (
        <p>Loading issues...</p>
      ) : error ? (
        <p>{error}</p>
      ) : issues.length === 0 ? (
        <p>No issues available. Create your first issue!</p>
      ) : (
        <div className="issues-list">
          {filteredIssues.map((issue) => (
            <div className="issue-card" key={issue._id}>
              <h3>{issue.title}</h3>
              <p>{issue.description}</p>
              <p>Priority: {issue.priority}</p>
              <p>Status: {issue.status}</p>
              <p>Assigned To: {issue.assignedTo}</p>
              <button
                type="button"
                onClick={() => handleEdit(issue)}
              >
                Edit
              </button>
              <button
  type="button"
  onClick={() => handleDelete(issue._id)}
  disabled={submitting}
>
  Delete
</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
