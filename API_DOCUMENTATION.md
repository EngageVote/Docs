# API Documentation

Complete reference for the EngageVote API.

## Table of Contents

- [Widget API](#widget-api)
- [Configuration](#configuration)
- [Methods](#methods)
- [Events](#events)
- [Data Sources](#data-sources)
- [REST API](#rest-api)

## Widget API

### Creating a Widget Instance

\`\`\`javascript
import EngageVote from 'engagevote';

const widget = new EngageVote(options);
\`\`\`

## Configuration

### Required Options

\`\`\`javascript
{
  containerId: string,      // ID of container element
  question: string,         // Prediction question
  predictionId: string,     // Unique identifier
  resolutionDate: string    // ISO 8601 date
}
\`\`\`

### Optional Options

\`\`\`javascript
{
  // Data Resolution
  dataSource: 'api' | 'manual' | 'custom',
  customResolver: async () => 'yes' | 'no',
  apiKey: string,

  // Styling
  theme: 'light' | 'dark',
  customStyles: {
    primaryColor: string,
    accentColor: string,
    backgroundColor: string,
    textColor: string
  },

  // Behavior
  showResults: boolean,
  allowVoting: boolean,
  autoResolve: boolean,

  // Callbacks
  onVote: (vote: 'yes' | 'no') => void,
  onResolve: (result: 'yes' | 'no') => void,
  onError: (error: Error) => void
}
\`\`\`

## Methods

### render()

Renders the widget to the DOM.

\`\`\`javascript
widget.render();
\`\`\`

**Returns**: `Promise<void>`

### destroy()

Removes the widget from the DOM and cleans up resources.

\`\`\`javascript
widget.destroy();
\`\`\`

### resolve(outcome)

Manually resolve the prediction.

\`\`\`javascript
widget.resolve('yes');
widget.resolve('no');
\`\`\`

**Parameters**:
- `outcome` (string): 'yes' or 'no'

**Returns**: `Promise<void>`

### getVotes()

Get current vote counts.

\`\`\`javascript
const votes = await widget.getVotes();
// Returns: { yes: 150, no: 89, total: 239 }
\`\`\`

**Returns**: `Promise<{yes: number, no: number, total: number}>`

### getResult()

Get the current prediction result.

\`\`\`javascript
const result = await widget.getResult();
// Returns: { outcome: 'yes', resolved: true, timestamp: '2025-10-24T...' }
\`\`\`

**Returns**: `Promise<{outcome: string, resolved: boolean, timestamp: string}>`

### updateQuestion(newQuestion)

Update the prediction question.

\`\`\`javascript
widget.updateQuestion('New question?');
\`\`\`

**Parameters**:
- `newQuestion` (string): New prediction question

**Returns**: `Promise<void>`

### setTheme(theme)

Change the widget theme.

\`\`\`javascript
widget.setTheme('dark');
\`\`\`

**Parameters**:
- `theme` (string): 'light' or 'dark'

**Returns**: `void`

## Events

### vote

Fired when a user casts a vote.

\`\`\`javascript
widget.on('vote', (data) => {
  console.log('Vote:', data.vote); // 'yes' or 'no'
  console.log('Total votes:', data.totalVotes);
});
\`\`\`

**Event Data**:
\`\`\`javascript
{
  vote: 'yes' | 'no',
  totalVotes: number,
  timestamp: string
}
\`\`\`

### resolve

Fired when the prediction is resolved.

\`\`\`javascript
widget.on('resolve', (data) => {
  console.log('Outcome:', data.outcome);
  console.log('Final votes:', data.votes);
});
\`\`\`

**Event Data**:
\`\`\`javascript
{
  outcome: 'yes' | 'no',
  votes: { yes: number, no: number },
  timestamp: string
}
\`\`\`

### error

Fired when an error occurs.

\`\`\`javascript
widget.on('error', (error) => {
  console.error('Widget error:', error.message);
});
\`\`\`

**Event Data**:
\`\`\`javascript
{
  message: string,
  code: string,
  details: any
}
\`\`\`

### ready

Fired when the widget is fully loaded and ready.

\`\`\`javascript
widget.on('ready', () => {
  console.log('Widget is ready');
});
\`\`\`

## Data Sources

### API Data Source

Automatically resolve using external APIs.

\`\`\`javascript
const widget = new EngageVote({
  containerId: 'widget',
  question: 'Will BTC reach $100,000?',
  predictionId: 'btc-100k',
  resolutionDate: '2025-12-31',
  dataSource: 'api',
  apiKey: 'your-api-key',
  apiEndpoint: 'https://api.example.com/price'
});
\`\`\`

**Supported APIs**:
- CoinMarketCap (crypto prices)
- Alpha Vantage (stock prices)
- OpenWeather (weather data)
- ESPN (sports scores)
- Custom endpoints

### Manual Data Source

Manually resolve the prediction.

\`\`\`javascript
const widget = new EngageVote({
  containerId: 'widget',
  question: 'Will the event happen?',
  predictionId: 'event-2025',
  resolutionDate: '2025-10-25',
  dataSource: 'manual'
});

// Later, manually resolve
widget.resolve('yes');
\`\`\`

### Custom Data Source

Use a custom function to resolve.

\`\`\`javascript
const widget = new EngageVote({
  containerId: 'widget',
  question: 'Will the product launch?',
  predictionId: 'product-launch',
  resolutionDate: '2025-11-15',
  dataSource: 'custom',
  customResolver: async () => {
    const response = await fetch('/api/product-status');
    const data = await response.json();
    return data.launched ? 'yes' : 'no';
  }
});
\`\`\`

## REST API

### Authentication

Include your API key in the Authorization header:

\`\`\`
Authorization: Bearer YOUR_API_KEY
\`\`\`

### Base URL

\`\`\`
https://api.engagevote.io/v1
\`\`\`

### Endpoints

#### Create Prediction

\`\`\`
POST /predictions
\`\`\`

**Request Body**:
\`\`\`json
{
  "question": "Will Bitcoin reach $100,000?",
  "predictionId": "btc-100k",
  "resolutionDate": "2025-12-31",
  "dataSource": "api",
  "apiEndpoint": "https://api.coinmarketcap.com/v1/ticker/bitcoin"
}
\`\`\`

**Response**:
\`\`\`json
{
  "id": "pred_123abc",
  "question": "Will Bitcoin reach $100,000?",
  "predictionId": "btc-100k",
  "resolutionDate": "2025-12-31",
  "status": "active",
  "createdAt": "2025-10-23T10:00:00Z"
}
\`\`\`

#### Get Prediction

\`\`\`
GET /predictions/{predictionId}
\`\`\`

**Response**:
\`\`\`json
{
  "id": "pred_123abc",
  "question": "Will Bitcoin reach $100,000?",
  "predictionId": "btc-100k",
  "status": "active",
  "votes": {
    "yes": 150,
    "no": 89
  },
  "resolved": false,
  "outcome": null
}
\`\`\`

#### Cast Vote

\`\`\`
POST /predictions/{predictionId}/votes
\`\`\`

**Request Body**:
\`\`\`json
{
  "vote": "yes"
}
\`\`\`

**Response**:
\`\`\`json
{
  "success": true,
  "votes": {
    "yes": 151,
    "no": 89
  }
}
\`\`\`

#### Resolve Prediction

\`\`\`
POST /predictions/{predictionId}/resolve
\`\`\`

**Request Body**:
\`\`\`json
{
  "outcome": "yes"
}
\`\`\`

**Response**:
\`\`\`json
{
  "success": true,
  "outcome": "yes",
  "resolvedAt": "2025-10-24T15:30:00Z"
}
\`\`\`

#### Get Votes

\`\`\`
GET /predictions/{predictionId}/votes
\`\`\`

**Response**:
\`\`\`json
{
  "yes": 150,
  "no": 89,
  "total": 239
}
\`\`\`

### Error Responses

All errors follow this format:

\`\`\`json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Invalid prediction ID",
    "details": {}
  }
}
\`\`\`

**Common Error Codes**:
- `INVALID_REQUEST` - Invalid request parameters
- `UNAUTHORIZED` - Missing or invalid API key
- `NOT_FOUND` - Prediction not found
- `ALREADY_RESOLVED` - Prediction already resolved
- `RATE_LIMITED` - Too many requests

## Rate Limiting

- **Free Tier**: 100 requests/hour
- **Pro Tier**: 10,000 requests/hour
- **Enterprise**: Custom limits

Rate limit headers:
\`\`\`
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1635072000
\`\`\`

## Webhooks

Receive real-time notifications for prediction events.

### Setup

Configure webhooks in your dashboard:
\`\`\`
https://your-domain.com/webhooks/engagevote
\`\`\`

### Events

**prediction.voted**
\`\`\`json
{
  "event": "prediction.voted",
  "predictionId": "btc-100k",
  "vote": "yes",
  "timestamp": "2025-10-23T10:30:00Z"
}
\`\`\`

**prediction.resolved**
\`\`\`json
{
  "event": "prediction.resolved",
  "predictionId": "btc-100k",
  "outcome": "yes",
  "timestamp": "2025-10-24T15:30:00Z"
}
\`\`\`

## Examples

### Complete Example

\`\`\`javascript
import EngageVote from 'engagevote';

// Create widget
const widget = new EngageVote({
  containerId: 'my-prediction',
  question: 'Will the stock market go up tomorrow?',
  predictionId: 'market-2025-10-24',
  resolutionDate: '2025-10-24T16:00:00Z',
  dataSource: 'custom',
  customResolver: async () => {
    const response = await fetch('/api/market-status');
    const data = await response.json();
    return data.up ? 'yes' : 'no';
  }
});

// Listen to events
widget.on('vote', (data) => {
  console.log(`Vote cast: ${data.vote}`);
});

widget.on('resolve', (data) => {
  console.log(`Prediction resolved: ${data.outcome}`);
});

widget.on('error', (error) => {
  console.error(`Error: ${error.message}`);
});

// Render
widget.render();

// Get current votes
const votes = await widget.getVotes();
console.log(`Current votes: ${votes.yes} yes, ${votes.no} no`);
\`\`\`

---

For more help, visit [support.engagevote.io](https://support.engagevote.io)
