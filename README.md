# EngageVote

> Turn any question into a live prediction. Instant Yes/No voting, resolved by real data—no login, no crypto, just engagement.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub Stars](https://img.shields.io/github/stars/engagevote/engagevote?style=social)](https://github.com/engagevote/engagevote)

## Overview

EngageVote is a lightweight, embeddable prediction widget that transforms any website into an interactive polling platform. Users can instantly cast Yes/No votes on predictions, which are automatically resolved using real-world data—all without requiring login, cryptocurrency, or complex setup.

Perfect for:
- **News & Media Sites** - Engage readers with live prediction polls
- **Crypto & Finance Platforms** - Create market prediction widgets
- **Community Forums** - Boost user engagement with interactive voting
- **Blogs & Content Sites** - Add interactive elements to increase time-on-page
- **Event Platforms** - Let attendees predict outcomes in real-time

## Key Features

✨ **Real-Time Voting** - Users instantly cast Yes/No votes on any prediction  
🤖 **Automatic Resolution** - Widget auto-checks real data or APIs and resolves outcomes without manual intervention  
⚡ **Effortless Integration** - Embed with a simple script—works on any website, no coding skills required  
📈 **Boost Engagement** - Spark interactive participation and keep your audience coming back  
🔄 **Unlimited Predictions** - Create, embed, and resolve unlimited prediction polls from a single widget  
🎯 **No Authentication Required** - Users vote instantly without login or account creation  

## Quick Start

### 1. Create a Prediction

Define your prediction question and generate your unique embed script:

\`\`\`javascript
<script src="https://widget.engagevote.io/embed.js"></script>
<div id="engagevote-widget" 
     data-question="Will Bitcoin reach $100,000 this month?"
     data-prediction-id="btc-100k-nov"
     data-resolution-date="2025-11-30">
</div>
\`\`\`

### 2. Embed on Your Website

Paste the script into your website's HTML—no coding or login required. The widget instantly displays a live Yes/No prediction poll.

### 3. Auto-Resolve & Share Results

When the event ends, EngageVote fetches real-world data to resolve the outcome and displays final results to your users.

## Installation

See [INSTALLATION.md](./INSTALLATION.md) for detailed setup instructions.

### Basic Setup

\`\`\`bash
npm install engagevote
\`\`\`

\`\`\`javascript
import EngageVote from 'engagevote';

const widget = new EngageVote({
  containerId: 'engagevote-widget',
  question: 'Will the stock market go up tomorrow?',
  predictionId: 'market-prediction-001',
  resolutionDate: '2025-10-24',
  dataSource: 'api' // or 'manual'
});

widget.render();
\`\`\`

## Documentation

- **[Installation Guide](./INSTALLATION.md)** - Setup and configuration
- **[API Documentation](./API_DOCUMENTATION.md)** - Complete API reference
- **[Contributing Guide](./CONTRIBUTING.md)** - How to contribute to the project
- **[Code of Conduct](./CODE_OF_CONDUCT.md)** - Community guidelines

## Usage Examples

### Example 1: Crypto Price Prediction

\`\`\`html
<div id="btc-prediction" 
     data-question="Will BTC reach $100,000 by end of 2025?"
     data-prediction-id="btc-100k"
     data-resolution-date="2025-12-31"
     data-data-source="coinmarketcap">
</div>
<script src="https://widget.engagevote.io/embed.js"></script>
\`\`\`

### Example 2: Sports Event Prediction

\`\`\`html
<div id="sports-prediction"
     data-question="Will the home team win?"
     data-prediction-id="game-2025-10-23"
     data-resolution-date="2025-10-23T22:00:00Z"
     data-data-source="espn">
</div>
<script src="https://widget.engagevote.io/embed.js"></script>
\`\`\`

### Example 3: Custom Data Resolution

\`\`\`javascript
const widget = new EngageVote({
  containerId: 'custom-prediction',
  question: 'Will our product launch on time?',
  predictionId: 'product-launch-2025',
  resolutionDate: '2025-11-15',
  dataSource: 'custom',
  customResolver: async () => {
    const response = await fetch('/api/product-status');
    const data = await response.json();
    return data.launched ? 'yes' : 'no';
  }
});
\`\`\`

## API Reference

### Widget Configuration

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| `containerId` | string | Yes | ID of the container element |
| `question` | string | Yes | The prediction question |
| `predictionId` | string | Yes | Unique identifier for the prediction |
| `resolutionDate` | string | Yes | ISO 8601 date when prediction resolves |
| `dataSource` | string | No | Data source for auto-resolution (api, manual, custom) |
| `customResolver` | function | No | Custom function for resolution logic |
| `theme` | object | No | Custom theme configuration |

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete details.

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Performance

- **Bundle Size**: ~15KB (gzipped)
- **Load Time**: <100ms on typical connections
- **No Dependencies**: Pure JavaScript, no external libraries required

## Security

- All data is transmitted over HTTPS
- XSS protection built-in
- CSRF tokens for API requests
- No sensitive data stored in localStorage

See [SECURITY.md](./SECURITY.md) for detailed security information.

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on how to get started.

## Community

- **Issues**: [GitHub Issues](https://github.com/engagevote/engagevote/issues)
- **Discussions**: [GitHub Discussions](https://github.com/engagevote/engagevote/discussions)
- **Email**: support@engagevote.io

## License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file for details.

## Roadmap

- [ ] Advanced analytics dashboard
- [ ] Multi-choice predictions (not just Yes/No)
- [ ] Leaderboard system for top predictors
- [ ] Custom branding options
- [ ] Webhook integrations
- [ ] Real-time notifications
- [ ] Mobile app

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for version history and updates.

---

**Made with ❤️ by the EngageVote team**
