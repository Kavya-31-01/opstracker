
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  // Fetch issues from backend
  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/issues")

        if (!response.ok) {
          throw new Error("Failed to fetch issues")
        }

        const data = await response.json()
        setIssues(data)

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchIssues()
  }, [])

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

      <h2>Issues</h2>
{loading ? (
  <p>Loading issues...</p>
) : error ? (
  <p>{error}</p>
) : issues.length === 0 ? (
  <p>No issues available. Create your first issue!</p>
) : (
  <div className="issues-list">
    {issues.map((issue) => (
      <div className="issue-card" key={issue._id}>
        <h3>{issue.title}</h3>

        <p>{issue.description}</p>

        <p>Priority: {issue.priority}</p>

        <p>Status: {issue.status}</p>

        <p>Assigned To: {issue.assignedTo}</p>
      </div>
    ))}
  </div>
)}    </div>
  )
}

export default App
