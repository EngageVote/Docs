# Installation Guide

Get EngageVote up and running in minutes.

## Table of Contents

- [Quick Start](#quick-start)
- [NPM Installation](#npm-installation)
- [CDN Installation](#cdn-installation)
- [Configuration](#configuration)
- [Troubleshooting](#troubleshooting)

## Quick Start

### Option 1: CDN (Easiest)

Add a single script tag to your HTML:

\`\`\`html
<div id="engagevote-widget" 
     data-question="Will Bitcoin reach $100,000?"
     data-prediction-id="btc-100k"
     data-resolution-date="2025-12-31">
</div>

<script src="https://widget.engagevote.io/embed.js"></script>
\`\`\`

That's it! The widget will automatically initialize.

### Option 2: NPM (Recommended for React/Vue/Angular)

\`\`\`bash
npm install engagevote
\`\`\`

\`\`\`javascript
import EngageVote from 'engagevote';

const widget = new EngageVote({
  containerId: 'engagevote-widget',
  question: 'Will the stock market go up tomorrow?',
  predictionId: 'market-001',
  resolutionDate: '2025-10-24'
});

widget.render();
\`\`\`

## NPM Installation

### Prerequisites

- Node.js 16 or higher
- npm 8 or higher (or yarn/pnpm)

### Installation Steps

1. **Install the package**
   \`\`\`bash
   npm install engagevote
   \`\`\`

2. **Import in your project**
   \`\`\`javascript
   import EngageVote from 'engagevote';
   \`\`\`

3. **Create and render a widget**
   \`\`\`javascript
   const widget = new EngageVote({
     containerId: 'my-widget',
     question: 'Your prediction question?',
     predictionId: 'unique-id',
     resolutionDate: '2025-10-24'
   });

   widget.render();
   \`\`\`

### React Example

\`\`\`jsx
import { useEffect, useRef } from 'react';
import EngageVote from 'engagevote';

export function PredictionWidget() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const widget = new EngageVote({
        containerId: containerRef.current.id,
        question: 'Will the project launch on time?',
        predictionId: 'project-launch-2025',
        resolutionDate: '2025-11-15'
      });

      widget.render();
    }
  }, []);

  return <div id="engagevote-widget" ref={containerRef} />;
}
\`\`\`

### Vue Example

\`\`\`vue
<template>
  <div id="engagevote-widget"></div>
</template>

<script>
import { onMounted } from 'vue';
import EngageVote from 'engagevote';

export default {
  setup() {
    onMounted(() => {
      const widget = new EngageVote({
        containerId: 'engagevote-widget',
        question: 'Will the event happen?',
        predictionId: 'event-2025',
        resolutionDate: '2025-10-25'
      });

      widget.render();
    });
  }
};
</script>
\`\`\`

## CDN Installation

### Basic CDN Setup

\`\`\`html
<!DOCTYPE html>
<html>
<head>
  <title>EngageVote Example</title>
</head>
<body>
  <h1>Make Your Prediction</h1>
  
  <div id="engagevote-widget" 
       data-question="Will Bitcoin reach $100,000?"
       data-prediction-id="btc-100k"
       data-resolution-date="2025-12-31">
  </div>

  <script src="https://widget.engagevote.io/embed.js"></script>
</body>
</html>
\`\`\`

### Multiple Widgets

\`\`\`html
<div id="prediction-1" 
     data-question="Question 1?"
     data-prediction-id="pred-1"
     data-resolution-date="2025-10-24">
</div>

<div id="prediction-2" 
     data-question="Question 2?"
     data-prediction-id="pred-2"
     data-resolution-date="2025-10-25">
</div>

<script src="https://widget.engagevote.io/embed.js"></script>
\`\`\`

## Configuration

### Basic Configuration

\`\`\`javascript
const widget = new EngageVote({
  // Required
  containerId: 'engagevote-widget',
  question: 'Your prediction question?',
  predictionId: 'unique-id',
  resolutionDate: '2025-10-24',

  // Optional
  dataSource: 'api',
  theme: 'light',
  showResults: true
});
\`\`\`

### Configuration Options

| Option | Type | Required | Default | Description |
|--------|------|----------|---------|-------------|
| `containerId` | string | Yes | - | ID of container element |
| `question` | string | Yes | - | The prediction question |
| `predictionId` | string | Yes | - | Unique identifier |
| `resolutionDate` | string | Yes | - | ISO 8601 date |
| `dataSource` | string | No | 'manual' | 'api', 'manual', or 'custom' |
| `theme` | string | No | 'light' | 'light' or 'dark' |
| `showResults` | boolean | No | true | Show results after resolution |
| `customResolver` | function | No | - | Custom resolution function |
| `apiKey` | string | No | - | API key for data sources |
| `onVote` | function | No | - | Callback when user votes |
| `onResolve` | function | No | - | Callback when prediction resolves |

### Advanced Configuration

\`\`\`javascript
const widget = new EngageVote({
  containerId: 'engagevote-widget',
  question: 'Will the product launch on time?',
  predictionId: 'product-launch-2025',
  resolutionDate: '2025-11-15',
  
  // Custom data resolution
  dataSource: 'custom',
  customResolver: async () => {
    const response = await fetch('/api/product-status');
    const data = await response.json();
    return data.launched ? 'yes' : 'no';
  },

  // Callbacks
  onVote: (vote) => {
    console.log('User voted:', vote);
  },

  onResolve: (result) => {
    console.log('Prediction resolved:', result);
  },

  // Styling
  theme: 'dark',
  customStyles: {
    primaryColor: '#3b82f6',
    accentColor: '#10b981'
  }
});

widget.render();
\`\`\`

## Troubleshooting

### Widget Not Appearing

**Problem**: The widget div is empty or not showing.

**Solutions**:
1. Verify the container element exists in the DOM
2. Check that `containerId` matches the element's ID
3. Ensure the script is loaded after the container element
4. Check browser console for errors

\`\`\`html
<!-- Correct order -->
<div id="engagevote-widget"></div>
<script src="https://widget.engagevote.io/embed.js"></script>

<!-- Incorrect order -->
<script src="https://widget.engagevote.io/embed.js"></script>
<div id="engagevote-widget"></div>
\`\`\`

### CORS Errors

**Problem**: "Access to XMLHttpRequest blocked by CORS policy"

**Solution**: Ensure your domain is whitelisted in your EngageVote dashboard settings.

### Widget Not Resolving

**Problem**: Prediction doesn't auto-resolve at the specified date.

**Solutions**:
1. Verify `resolutionDate` is in valid ISO 8601 format
2. Check that the data source is correctly configured
3. For custom resolvers, ensure the function returns 'yes' or 'no'
4. Check API key is valid if using external data sources

### Styling Issues

**Problem**: Widget styling doesn't match your site.

**Solutions**:
1. Use the `theme` option: `theme: 'dark'` or `theme: 'light'`
2. Use `customStyles` to override colors
3. Check for CSS conflicts with your site's styles
4. Use CSS specificity to override widget styles

\`\`\`css
#engagevote-widget {
  /* Your custom styles */
}
\`\`\`

### Performance Issues

**Problem**: Widget is slow to load or render.

**Solutions**:
1. Ensure you're using the minified CDN version
2. Lazy load the widget if not immediately visible
3. Check for network throttling in browser DevTools
4. Verify API responses are fast

## Getting Help

- **Documentation**: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- **Issues**: [GitHub Issues](https://github.com/engagevote/engagevote/issues)
- **Email**: support@engagevote.io

---

Ready to get started? [Create your first prediction!](https://engagevote.io/dashboard)
