# Contributing to EngageVote

Thank you for your interest in contributing to EngageVote! We welcome contributions from everyone, whether it's bug reports, feature requests, documentation improvements, or code contributions.

## Code of Conduct

Please read and follow our [Code of Conduct](./CODE_OF_CONDUCT.md) to ensure a welcoming and inclusive community.

## Getting Started

### Prerequisites

- Node.js 16+ and npm 8+
- Git
- Basic understanding of JavaScript/TypeScript

### Setting Up Your Development Environment

1. **Fork the repository**
   \`\`\`bash
   git clone https://github.com/YOUR_USERNAME/engagevote.git
   cd engagevote
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Create a feature branch**
   \`\`\`bash
   git checkout -b feature/your-feature-name
   \`\`\`

4. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

## Development Workflow

### Making Changes

1. Make your changes in a feature branch
2. Follow the code style guidelines (see below)
3. Write or update tests for your changes
4. Update documentation as needed

### Code Style Guidelines

- **Formatting**: Use Prettier (configured in `.prettierrc`)
  \`\`\`bash
  npm run format
  \`\`\`

- **Linting**: Use ESLint
  \`\`\`bash
  npm run lint
  \`\`\`

- **TypeScript**: Ensure strict mode compliance
  \`\`\`bash
  npm run type-check
  \`\`\`

### Commit Messages

Follow the Conventional Commits format:

\`\`\`
type(scope): subject

body

footer
\`\`\`

**Types**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`

**Examples**:
- `feat(widget): add custom theme support`
- `fix(resolution): handle edge case in date parsing`
- `docs(readme): update installation instructions`

### Testing

Write tests for all new features and bug fixes:

\`\`\`bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
\`\`\`

Test files should be placed alongside source files with `.test.ts` or `.spec.ts` extension.

## Submitting Changes

### Before You Submit

1. **Run the full test suite**
   \`\`\`bash
   npm test
   \`\`\`

2. **Check code quality**
   \`\`\`bash
   npm run lint
   npm run format
   npm run type-check
   \`\`\`

3. **Build the project**
   \`\`\`bash
   npm run build
   \`\`\`

4. **Update documentation** if your changes affect user-facing features

### Creating a Pull Request

1. Push your branch to your fork
2. Create a Pull Request against the `main` branch
3. Fill out the PR template completely
4. Link any related issues

**PR Title Format**: Follow the same convention as commit messages
- `feat: add custom theme support`
- `fix: resolve widget initialization bug`

**PR Description Should Include**:
- What problem does this solve?
- How does it solve it?
- Any breaking changes?
- Screenshots/demos if applicable

## Types of Contributions

### Bug Reports

Found a bug? Please create an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Browser/environment details
- Screenshots if applicable

### Feature Requests

Have an idea? Please create an issue with:
- Clear description of the feature
- Use cases and benefits
- Proposed API/interface
- Any alternatives considered

### Documentation

Help improve our docs:
- Fix typos or unclear explanations
- Add examples or tutorials
- Improve API documentation
- Add troubleshooting guides

### Code Reviews

Review open PRs and provide constructive feedback. This helps maintain code quality and helps contributors improve.

## Project Structure

\`\`\`
engagevote/
├── src/
│   ├── core/           # Core widget logic
│   ├── ui/             # UI components
│   ├── api/            # API client
│   ├── resolvers/      # Data resolution logic
│   └── types/          # TypeScript types
├── tests/              # Test files
├── docs/               # Documentation
├── examples/           # Example implementations
└── scripts/            # Build and utility scripts
\`\`\`

## Common Tasks

### Adding a New Feature

1. Create an issue describing the feature
2. Discuss the approach with maintainers
3. Create a feature branch
4. Implement with tests
5. Update documentation
6. Submit PR

### Fixing a Bug

1. Create an issue or reference existing one
2. Create a fix branch
3. Add a test that reproduces the bug
4. Fix the bug
5. Verify the test passes
6. Submit PR

### Updating Documentation

1. Edit the relevant `.md` file
2. Preview changes locally
3. Submit PR with clear description

## Getting Help

- **Questions**: Use [GitHub Discussions](https://github.com/engagevote/engagevote/discussions)
- **Issues**: Check [existing issues](https://github.com/engagevote/engagevote/issues)
- **Email**: dev@engagevote.io

## Recognition

Contributors will be recognized in:
- [CONTRIBUTORS.md](./CONTRIBUTORS.md)
- Release notes for significant contributions
- GitHub contributors page

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for making EngageVote better! 🚀
