import Link from "next/link"

export default function FAQ() {
  const faqs = [
    {
      question: "What is EngageVote?",
      answer:
        "EngageVote is a comprehensive voting and engagement utility that enables developers to easily integrate voting functionality into their applications. It supports multiple voting types, real-time results, and advanced analytics.",
    },
    {
      question: "How do I get started?",
      answer:
        "Start by installing the npm package, then follow our Getting Started guide. You'll need an API key which you can obtain from your dashboard.",
    },
    {
      question: "What voting types are supported?",
      answer:
        "EngageVote supports single-choice, multiple-choice, and ranked-choice voting. You can also create custom voting systems using our API.",
    },
    {
      question: "Is EngageVote secure?",
      answer:
        "Yes, EngageVote uses enterprise-grade security including AES-256 encryption, fraud detection, and compliance with voting standards. All data is encrypted in transit and at rest.",
    },
    {
      question: "Can I use EngageVote for anonymous voting?",
      answer:
        "Yes, EngageVote supports anonymous voting. You can configure sessions to allow anonymous participation while still maintaining security and preventing duplicate votes.",
    },
    {
      question: "What is the rate limit?",
      answer: "The default rate limit is 1000 requests per minute per API key. Contact support for higher limits.",
    },
    {
      question: "Do you offer webhooks?",
      answer:
        "Yes, EngageVote supports webhooks for real-time notifications about voting events. Configure your webhook URL when creating a session.",
    },
    {
      question: "Can I change my vote after casting it?",
      answer:
        "Yes, you can allow users to change their votes by setting the allowChangingVote option to true when creating a session. You can also set a deadline for vote changes.",
    },
    {
      question: "How do I get voting results?",
      answer:
        "Use the getResults() method to retrieve current voting results. Results are updated in real-time and include vote counts and percentages.",
    },
    {
      question: "What analytics are available?",
      answer:
        "EngageVote provides comprehensive analytics including demographic breakdowns, geographic distribution, voting patterns, and detailed reporting.",
    },
    {
      question: "Is there a free tier?",
      answer:
        "Yes, EngageVote offers a free tier with limited features. Check our pricing page for details on all available plans.",
    },
    {
      question: "How do I report a bug?",
      answer:
        "Please report bugs on our GitHub repository or contact our support team. We appreciate detailed bug reports with reproduction steps.",
    },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      <nav className="hidden md:block fixed left-0 top-0 h-screen w-64 bg-card border-r border-border p-6 overflow-y-auto">
        <Link href="/" className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold">EV</div>
          <span className="font-bold text-lg text-foreground">EngageVote</span>
        </Link>
        <div className="space-y-2">
          <Link href="/" className="block px-4 py-2 rounded text-foreground hover:bg-background transition-colors">
            Home
          </Link>
          <Link
            href="/docs/getting-started"
            className="block px-4 py-2 rounded text-foreground hover:bg-background transition-colors"
          >
            Getting Started
          </Link>
          <Link
            href="/docs/api-reference"
            className="block px-4 py-2 rounded text-foreground hover:bg-background transition-colors"
          >
            API Reference
          </Link>
          <Link
            href="/docs/examples"
            className="block px-4 py-2 rounded text-foreground hover:bg-background transition-colors"
          >
            Examples
          </Link>
          <Link href="/docs/faq" className="block px-4 py-2 rounded bg-primary text-primary-foreground font-semibold">
            FAQ
          </Link>
        </div>
      </nav>

      <main className="flex-1 md:ml-64 overflow-auto">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h1 className="text-5xl font-bold mb-2 text-foreground">Frequently Asked Questions</h1>
          <p className="text-lg text-muted mb-8">Find answers to common questions about EngageVote</p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="bg-card border border-border rounded-lg p-6 group cursor-pointer hover:border-primary hover:bg-card/80 transition-all"
              >
                <summary className="flex items-center justify-between font-semibold text-lg text-foreground hover:text-primary transition-colors">
                  {faq.question}
                  <span className="transform group-open:rotate-180 transition-transform text-primary">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                      />
                    </svg>
                  </span>
                </summary>
                <p className="mt-4 text-foreground/90 leading-relaxed text-base">{faq.answer}</p>
              </details>
            ))}
          </div>

          

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-bold text-foreground mb-3">Response Time</h3>
              <p className="text-foreground/80">
                We typically respond to support emails within 24 hours during business days.
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h3 className="text-xl font-bold text-foreground mb-3">Documentation</h3>
              <p className="text-foreground/80">
                Check our comprehensive guides and API documentation for quick answers.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
