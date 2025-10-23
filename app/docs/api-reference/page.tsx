import Link from "next/link"

export default function APIReference() {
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
          <Link href="/docs/api-reference" className="block px-4 py-2 rounded bg-primary text-primary-foreground">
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
          <h1 className="text-4xl font-bold mb-6">API Reference</h1>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-muted mb-8">
              Complete reference documentation for all EngageVote API endpoints and methods.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">Authentication</h2>
            <p className="mb-4">
              All API requests require authentication using your API key. Include it in the Authorization header:
            </p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`Authorization: Bearer YOUR_API_KEY`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Core Methods</h2>

            <h3 className="text-2xl font-semibold mt-8 mb-4">createSession(config)</h3>
            <p className="mb-4">Creates a new voting session with the specified configuration.</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`POST /api/sessions
Content-Type: application/json

{
  "title": "string",
  "description": "string",
  "type": "single-choice" | "multiple-choice" | "ranked-choice",
  "options": [
    { "id": "string", "label": "string" }
  ],
  "duration": number,
  "allowMultiple": boolean,
  "requireAuthentication": boolean
}

Response:
{
  "id": "session-123",
  "createdAt": "2024-01-15T10:30:00Z",
  "expiresAt": "2024-01-15T11:30:00Z",
  "status": "active"
}`}</code>
              </pre>
            </div>

            <h3 className="text-2xl font-semibold mt-8 mb-4">castVote(voteData)</h3>
            <p className="mb-4">Records a vote in an active voting session.</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`POST /api/sessions/:sessionId/votes
Content-Type: application/json

{
  "userId": "string",
  "optionId": "string" | "string[]",
  "metadata": {
    "userAgent": "string",
    "timestamp": "string"
  }
}

Response:
{
  "success": true,
  "voteId": "vote-456",
  "sessionId": "session-123",
  "timestamp": "2024-01-15T10:35:00Z"
}`}</code>
              </pre>
            </div>

            <h3 className="text-2xl font-semibold mt-8 mb-4">getResults(sessionId)</h3>
            <p className="mb-4">Retrieves current voting results for a session.</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`GET /api/sessions/:sessionId/results

Response:
{
  "sessionId": "session-123",
  "totalVotes": 150,
  "status": "active",
  "options": [
    {
      "id": "1",
      "label": "Option A",
      "votes": 75,
      "percentage": 50
    },
    {
      "id": "2",
      "label": "Option B",
      "votes": 75,
      "percentage": 50
    }
  ],
  "updatedAt": "2024-01-15T10:35:00Z"
}`}</code>
              </pre>
            </div>

            <h3 className="text-2xl font-semibold mt-8 mb-4">closeSession(sessionId)</h3>
            <p className="mb-4">Closes an active voting session and finalizes results.</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`POST /api/sessions/:sessionId/close

Response:
{
  "sessionId": "session-123",
  "status": "closed",
  "finalResults": {
    "totalVotes": 150,
    "options": [...]
  },
  "closedAt": "2024-01-15T10:40:00Z"
}`}</code>
              </pre>
            </div>

            <h3 className="text-2xl font-semibold mt-8 mb-4">getSession(sessionId)</h3>
            <p className="mb-4">Retrieves detailed information about a specific voting session.</p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`GET /api/sessions/:sessionId

Response:
{
  "id": "session-123",
  "title": "What is your favorite feature?",
  "description": "Help us understand what matters most to you",
  "type": "single-choice",
  "status": "active",
  "createdAt": "2024-01-15T10:30:00Z",
  "expiresAt": "2024-01-15T11:30:00Z",
  "totalVotes": 150,
  "options": [...]
}`}</code>
              </pre>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Error Codes</h2>
            <div className="bg-card border border-border rounded-lg p-6 mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-4">Code</th>
                    <th className="text-left py-2 px-4">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="py-2 px-4 font-mono text-accent">SESSION_NOT_FOUND</td>
                    <td className="py-2 px-4">The specified session does not exist</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-2 px-4 font-mono text-accent">SESSION_EXPIRED</td>
                    <td className="py-2 px-4">The voting session has expired</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-2 px-4 font-mono text-accent">DUPLICATE_VOTE</td>
                    <td className="py-2 px-4">User has already voted in this session</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-2 px-4 font-mono text-accent">INVALID_OPTION</td>
                    <td className="py-2 px-4">The selected option is invalid</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-2 px-4 font-mono text-accent">UNAUTHORIZED</td>
                    <td className="py-2 px-4">Invalid or missing API key</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 font-mono text-accent">RATE_LIMITED</td>
                    <td className="py-2 px-4">Too many requests, please retry later</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2 className="text-3xl font-bold mt-12 mb-4">Rate Limiting</h2>
            <p className="mb-4">
              API requests are rate limited to 1000 requests per minute per API key. When you exceed this limit, you'll
              receive a 429 status code with a Retry-After header indicating when you can retry.
            </p>

            <h2 className="text-3xl font-bold mt-12 mb-4">Webhooks</h2>
            <p className="mb-4">
              EngageVote supports webhooks for real-time notifications about voting events. Configure your webhook URL
              when creating a session.
            </p>
            <div className="bg-card border border-border rounded-lg p-4 mb-6 overflow-x-auto">
              <pre className="text-sm">
                <code>{`// Webhook payload for vote events
{
  "event": "vote.cast",
  "sessionId": "session-123",
  "voteId": "vote-456",
  "userId": "user-123",
  "optionId": "1",
  "timestamp": "2024-01-15T10:35:00Z"
}

// Webhook payload for session completion
{
  "event": "session.completed",
  "sessionId": "session-123",
  "totalVotes": 150,
  "finalResults": {...},
  "timestamp": "2024-01-15T11:30:00Z"
}`}</code>
              </pre>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
