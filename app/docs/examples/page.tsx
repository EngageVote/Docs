"use client"

import Link from "next/link"

export default function Examples() {
  return (
    <div className="flex min-h-screen bg-background">
      <nav className="hidden md:block fixed left-0 top-0 h-screen w-64 bg-card border-r border-border p-6 overflow-y-auto">
        <Link href="/" className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold">EV</div>
          <span className="font-bold text-lg">EngageVote</span>
        </Link>
        <div className="space-y-2">
          <Link href="/" className="block px-4 py-2 rounded text-foreground hover:bg-background">
            Home
          </Link>
          <Link href="/docs/getting-started" className="block px-4 py-2 rounded text-foreground hover:bg-background">
            Getting Started
          </Link>
          <Link href="/docs/api-reference" className="block px-4 py-2 rounded text-foreground hover:bg-background">
            API Reference
          </Link>
          <Link href="/docs/examples" className="block px-4 py-2 rounded bg-primary text-primary-foreground">
            Examples
          </Link>
          <Link href="/docs/faq" className="block px-4 py-2 rounded text-foreground hover:bg-background">
            FAQ
          </Link>
        </div>
      </nav>

      <main className="flex-1 md:ml-64 overflow-auto">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h1 className="text-4xl font-bold mb-6">Examples & Use Cases</h1>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted mb-8">
              Explore real-world examples and use cases for EngageVote. These examples demonstrate how to implement
              voting functionality in various scenarios.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">Simple Poll</h2>
            <p className="mb-4">Create a basic single-choice poll for quick feedback collection:</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`import { EngageVote } from 'engagevote'

const vote = new EngageVote({ apiKey: 'your-key' })

// Create a simple poll
const poll = await vote.createSession({
  title: 'What time works best for the meeting?',
  type: 'single-choice',
  options: [
    { id: '1', label: '9:00 AM' },
    { id: '2', label: '2:00 PM' },
    { id: '3', label: '4:00 PM' }
  ],
  duration: 1800 // 30 minutes
})

// Display results
const results = await vote.getResults(poll.id)
console.log(results)`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">React Component Example</h2>
            <p className="mb-4">Integrate EngageVote into a React component:</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`import React, { useState, useEffect } from 'react'
import { EngageVote } from 'engagevote'

export function VotingWidget({ sessionId }) {
  const [results, setResults] = useState(null)
  const [hasVoted, setHasVoted] = useState(false)
  const vote = new EngageVote({ apiKey: 'your-key' })

  useEffect(() => {
    const fetchResults = async () => {
      const data = await vote.getResults(sessionId)
      setResults(data)
    }
    fetchResults()
    const interval = setInterval(fetchResults, 5000)
    return () => clearInterval(interval)
  }, [sessionId])

  const handleVote = async (optionId) => {
    await vote.castVote({
      sessionId,
      userId: 'user-123',
      optionId
    })
    setHasVoted(true)
  }

  if (!results) return <div>Loading...</div>

  return (
    <div className="voting-widget">
      <h3>{results.title}</h3>
      {results.options.map(option => (
        <button
          key={option.id}
          onClick={() => handleVote(option.id)}
          disabled={hasVoted}
        >
          {option.label}: {option.votes} votes
        </button>
      ))}
    </div>
  )
}`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Survey with Multiple Choices</h2>
            <p className="mb-4">Create a survey allowing multiple selections:</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`const survey = await vote.createSession({
  title: 'Which features would you like to see?',
  type: 'multiple-choice',
  options: [
    { id: '1', label: 'Mobile App' },
    { id: '2', label: 'Dark Mode' },
    { id: '3', label: 'API Webhooks' },
    { id: '4', label: 'Advanced Analytics' },
    { id: '5', label: 'Team Collaboration' }
  ],
  duration: 7200, // 2 hours
  allowMultiple: true
})

// Cast vote with multiple options
await vote.castVote({
  sessionId: survey.id,
  userId: 'user-123',
  optionId: ['1', '3', '4'] // Multiple selections
})`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Ranked Choice Voting</h2>
            <p className="mb-4">Implement ranked choice voting for elections:</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`const election = await vote.createSession({
  title: 'Board Member Election',
  type: 'ranked-choice',
  options: [
    { id: '1', label: 'Alice Johnson' },
    { id: '2', label: 'Bob Smith' },
    { id: '3', label: 'Carol White' },
    { id: '4', label: 'David Brown' }
  ],
  duration: 86400, // 24 hours
  requireAuthentication: true,
  encryption: 'AES-256'
})

// Cast ranked vote
await vote.castVote({
  sessionId: election.id,
  userId: 'user-123',
  optionId: ['1', '3', '2', '4'] // Ranked order
})`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Real-time Results Dashboard</h2>
            <p className="mb-4">Build a live results dashboard with WebSocket updates:</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`import { EngageVote } from 'engagevote'

const vote = new EngageVote({ apiKey: 'your-key' })

// Subscribe to real-time updates
vote.onResultsUpdate(sessionId, (results) => {
  console.log('Results updated:', results)
  updateDashboard(results)
})

// Listen for vote events
vote.onVoteCast(sessionId, (event) => {
  console.log('New vote:', event)
  playNotificationSound()
})

// Listen for session completion
vote.onSessionComplete(sessionId, (finalResults) => {
  console.log('Voting complete:', finalResults)
  displayFinalResults(finalResults)
})`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Community Voting System</h2>
            <p className="mb-4">Implement a community voting system for feature requests:</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`// Create voting session for feature request
const featureVote = await vote.createSession({
  title: 'Vote on Next Feature Priority',
  description: 'Help us decide what to build next',
  type: 'ranked-choice',
  options: [
    { id: '1', label: 'Dark Mode Support' },
    { id: '2', label: 'Mobile App' },
    { id: '3', label: 'API Rate Limit Increase' },
    { id: '4', label: 'Advanced Reporting' }
  ],
  duration: 604800, // 1 week
  allowAnonymous: true,
  notifyOnCompletion: true,
  webhookUrl: 'https://your-domain.com/webhooks/vote'
})

// Get analytics
const analytics = await vote.getAnalytics(featureVote.id)
console.log('Demographic breakdown:', analytics.demographics)
console.log('Geographic distribution:', analytics.geography)`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Event Voting</h2>
            <p className="mb-4">Use EngageVote for event scheduling and venue selection:</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`// Vote on event date
const dateVote = await vote.createSession({
  title: 'When should we hold the conference?',
  type: 'single-choice',
  options: [
    { id: '1', label: 'March 15-17' },
    { id: '2', label: 'March 22-24' },
    { id: '3', label: 'March 29-31' }
  ],
  duration: 259200 // 3 days
})

// Vote on venue
const venueVote = await vote.createSession({
  title: 'Which venue do you prefer?',
  type: 'single-choice',
  options: [
    { id: '1', label: 'Downtown Convention Center' },
    { id: '2', label: 'Riverside Hotel' },
    { id: '3', label: 'Tech Park Auditorium' }
  ],
  duration: 259200
})`}</code>
              </pre>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
