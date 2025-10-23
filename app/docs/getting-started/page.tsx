import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function GettingStarted() {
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
          <Link href="/docs/getting-started" className="block px-4 py-2 rounded bg-primary text-primary-foreground">
            Getting Started
          </Link>
          <Link href="/docs/api-reference" className="block px-4 py-2 rounded text-foreground hover:bg-background">
            API Reference
          </Link>
          <Link href="/docs/examples" className="block px-4 py-2 rounded text-foreground hover:bg-background">
            Examples
          </Link>
          <Link href="/docs/faq" className="block px-4 py-2 rounded text-foreground hover:bg-background">
            FAQ
          </Link>
        </div>
      </nav>

      <main className="flex-1 md:ml-64 overflow-auto">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h1 className="text-4xl font-bold mb-6">Getting Started with EngageVote</h1>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted mb-8">
              This guide will walk you through the basics of setting up and using EngageVote in your application.
              Whether you're building a simple poll or a complex voting system, we've got you covered.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">Installation</h2>
            <p className="mb-4">
              EngageVote is available as an npm package and can be installed in your project using your preferred
              package manager.
            </p>

            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`npm install engagevote
# or
yarn add engagevote
# or
pnpm add engagevote`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Basic Setup</h2>
            <p className="mb-4">
              After installation, import EngageVote into your application and initialize it with your configuration.
            </p>

            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`import { EngageVote } from 'engagevote'

const vote = new EngageVote({
  apiKey: 'your-api-key',
  projectId: 'your-project-id',
  environment: 'production'
})

// Initialize the voting session
await vote.initialize()`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Creating Your First Vote</h2>
            <p className="mb-4">Creating a voting session is straightforward. Here's how to set up a simple poll:</p>

            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`const voteSession = await vote.createSession({
  title: 'What is your favorite feature?',
  description: 'Help us understand what matters most to you',
  type: 'single-choice',
  options: [
    { id: '1', label: 'Real-time Updates' },
    { id: '2', label: 'Analytics Dashboard' },
    { id: '3', label: 'API Integration' },
    { id: '4', label: 'Security Features' }
  ],
  duration: 3600, // 1 hour in seconds
  allowMultiple: false,
  requireAuthentication: false
})

console.log('Vote session created:', voteSession.id)`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Casting Votes</h2>
            <p className="mb-4">
              Users can cast their votes using the session ID. Here's how to handle vote submission:
            </p>

            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`// Cast a vote
const result = await vote.castVote({
  sessionId: voteSession.id,
  userId: 'user-123',
  optionId: '1',
  metadata: {
    userAgent: navigator.userAgent,
    timestamp: new Date().toISOString()
  }
})

if (result.success) {
  console.log('Vote recorded successfully')
} else {
  console.error('Vote failed:', result.error)
}`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Retrieving Results</h2>
            <p className="mb-4">Get real-time voting results and analytics for your session:</p>

            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`// Get current results
const results = await vote.getResults(voteSession.id)

console.log('Total votes:', results.totalVotes)
console.log('Results:', results.options.map(opt => ({
  label: opt.label,
  votes: opt.votes,
  percentage: ((opt.votes / results.totalVotes) * 100).toFixed(2) + '%'
})))`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Advanced Configuration</h2>
            <p className="mb-4">
              EngageVote supports advanced configuration options for more complex voting scenarios:
            </p>

            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`const advancedSession = await vote.createSession({
  title: 'Board Member Election',
  type: 'ranked-choice',
  options: [
    { id: '1', label: 'Alice Johnson' },
    { id: '2', label: 'Bob Smith' },
    { id: '3', label: 'Carol White' }
  ],
  
  // Advanced options
  encryption: 'AES-256',
  requireAuthentication: true,
  allowAnonymous: false,
  ipRestriction: ['192.168.1.0/24'],
  geolocation: true,
  
  // Voting rules
  minVoters: 10,
  maxVoters: 1000,
  allowChangingVote: true,
  changeVoteDeadline: 1800, // 30 minutes
  
  // Notifications
  notifyOnVote: true,
  notifyOnCompletion: true,
  webhookUrl: 'https://your-domain.com/webhooks/vote'
})`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Error Handling</h2>
            <p className="mb-4">Always implement proper error handling in your voting implementation:</p>

            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`try {
  const result = await vote.castVote({
    sessionId: voteSession.id,
    userId: 'user-123',
    optionId: '1'
  })
} catch (error) {
  if (error.code === 'SESSION_EXPIRED') {
    console.error('Voting session has expired')
  } else if (error.code === 'DUPLICATE_VOTE') {
    console.error('User has already voted')
  } else if (error.code === 'INVALID_OPTION') {
    console.error('Selected option is invalid')
  } else {
    console.error('Unexpected error:', error.message)
  }
}`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Next Steps</h2>
            <p className="mb-4">Now that you understand the basics, explore these resources:</p>
            <ul className="list-disc list-inside space-y-2 mb-8">
              <li>
                <Link href="/docs/api-reference" className="text-primary hover:text-accent">
                  Complete API Reference
                </Link>{" "}
                - Detailed documentation of all available methods
              </li>
              <li>
                <Link href="/docs/examples" className="text-primary hover:text-accent">
                  Code Examples
                </Link>{" "}
                - Real-world implementation examples
              </li>
              <li>
                <Link href="/docs/faq" className="text-primary hover:text-accent">
                  FAQ
                </Link>{" "}
                - Answers to common questions
              </li>
            </ul>

            <div className="bg-card border border-border rounded-lg p-6 mt-12">
              <h3 className="text-xl font-semibold mb-2">Need Help?</h3>
              <p className="text-muted mb-4">
                If you encounter any issues or have questions, check our FAQ or reach out to our support team.
              </p>
              <Link href="/docs/faq">
                <Button className="bg-primary hover:bg-primary/90">View FAQ</Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
