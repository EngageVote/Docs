import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background">
      <Navigation />
      <main className="flex-1 overflow-auto">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Hero Section */}
          <div className="mb-16">
            <div className="inline-block mb-4 px-3 py-1 bg-card border border-border rounded-full text-sm text-accent">
              Welcome to EngageVote
            </div>
            <h1 className="text-5xl font-bold mb-6 text-balance">Powerful Voting & Engagement Utility</h1>
            <p className="text-xl text-muted mb-8 leading-relaxed">
              EngageVote is a comprehensive utility designed to streamline voting processes and boost user engagement.
              Whether you're building a community platform, conducting surveys, or managing democratic decisions,
              EngageVote provides the tools you need.
            </p>
            <div className="flex gap-4">
              <Link href="/docs/getting-started">
                <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
              </Link>
              <Link href="/docs/api-reference">
                <Button variant="outline">View API Reference</Button>
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="p-6 bg-card border border-border rounded-lg hover:border-primary transition-colors">
              <h3 className="text-lg font-semibold mb-2">Real-time Voting</h3>
              <p className="text-muted">
                Instant vote counting and live result updates with WebSocket support for seamless real-time experiences.
              </p>
            </div>
            <div className="p-6 bg-card border border-border rounded-lg hover:border-primary transition-colors">
              <h3 className="text-lg font-semibold mb-2">Flexible Voting Types</h3>
              <p className="text-muted">
                Support for multiple voting methods including single choice, multiple choice, ranked voting, and custom
                voting systems.
              </p>
            </div>
            <div className="p-6 bg-card border border-border rounded-lg hover:border-primary transition-colors">
              <h3 className="text-lg font-semibold mb-2">Advanced Analytics</h3>
              <p className="text-muted">
                Comprehensive voting analytics, demographic breakdowns, and detailed reporting for informed
                decision-making.
              </p>
            </div>
            <div className="p-6 bg-card border border-border rounded-lg hover:border-primary transition-colors">
              <h3 className="text-lg font-semibold mb-2">Security First</h3>
              <p className="text-muted">
                Enterprise-grade security with vote encryption, fraud detection, and compliance with voting standards.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-card border border-border rounded-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Quick Navigation</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/docs/getting-started"
                className="p-4 bg-background border border-border rounded hover:border-primary transition-colors"
              >
                <h4 className="font-semibold mb-2">Getting Started</h4>
                <p className="text-sm text-muted">Learn the basics and set up your first voting session</p>
              </Link>
              <Link
                href="/docs/api-reference"
                className="p-4 bg-background border border-border rounded hover:border-primary transition-colors"
              >
                <h4 className="font-semibold mb-2">API Reference</h4>
                <p className="text-sm text-muted">Complete API documentation and endpoint reference</p>
              </Link>
              <Link
                href="/docs/examples"
                className="p-4 bg-background border border-border rounded hover:border-primary transition-colors"
              >
                <h4 className="font-semibold mb-2">Examples</h4>
                <p className="text-sm text-muted">Real-world examples and use case implementations</p>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
