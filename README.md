# TestGen - AI-Powered Test Case Generator

A modern web application that integrates with GitHub to automatically generate comprehensive test cases using AI. Built with React frontend and Node.js backend.

## 🚀 Features

- **GitHub Integration**: Browse and select files from your GitHub repositories
- **AI-Powered Test Generation**: Uses Gemini AI to analyze code and generate test case suggestions
- **Multiple Test Frameworks**: Supports JUnit, Jest, Selenium, PyTest, and more
- **Interactive UI**: Modern, responsive interface with real-time feedback
- **Pull Request Creation**: Automatically create PRs with generated test code (Bonus feature)
- **Syntax Highlighting**: Beautiful code display with proper syntax highlighting
- **File Explorer**: Browse repository structure and select multiple files

## 🛠️ Tech Stack

### Frontend

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icons
- **React Hot Toast** - Toast notifications
- **React Syntax Highlighter** - Code syntax highlighting

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Octokit** - GitHub API client
- **Axios** - HTTP client
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

### AI Integration

- **Google Gemini API** - Free tier AI for test case generation
- **Fallback System** - Works even without AI API keys

## 📋 Prerequisites

- Node.js 16+
- npm or yarn
- GitHub Personal Access Token
- Google Gemini API Key (optional, has fallback)

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd test-case-generator
npm run install-all
```

### 2. Environment Setup

Create a `.env` file in the `server` directory:

```bash
cd server
cp env.example .env
```

Edit the `.env` file with your API keys:

```env
# GitHub Configuration
GITHUB_TOKEN=your_github_personal_access_token_here

# AI Configuration (Gemini API - Free tier)
GEMINI_API_KEY=your_gemini_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development
```

### 3. Get API Keys

#### GitHub Personal Access Token

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Generate a new token with `repo` permissions
3. Copy the token to your `.env` file

#### Google Gemini API Key (Optional)

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key to your `.env` file

### 4. Start the Application

```bash
# From the root directory
npm run dev
```

This will start both the backend server (port 5000) and frontend (port 3000).

## 🎯 Usage Guide

### 1. Dashboard

- View all your GitHub repositories
- Search and filter repositories by language
- Click on any repository to browse files

### 2. File Selection

- Browse repository structure
- Select multiple code files for test generation
- Files are automatically analyzed for content

### 3. Test Case Generation

- AI analyzes selected files and generates test case summaries
- Each summary includes test type, framework, and description
- Click "Generate Code" to create actual test implementations

### 4. Code Generation

- Review generated test code with syntax highlighting
- Copy code or create a pull request directly
- Tests are automatically added to a new branch with PR

## 🔧 API Endpoints

### GitHub Integration

- `GET /api/github/repos` - List user repositories
- `GET /api/github/repos/:owner/:repo/files` - List repository files
- `GET /api/github/repos/:owner/:repo/content` - Get file content
- `POST /api/github/create-pr` - Create pull request

### AI Test Generation

- `POST /api/generate-test-summaries` - Generate test case summaries
- `POST /api/generate-test-code` - Generate specific test code

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface with smooth animations
- **Responsive Layout**: Works perfectly on desktop and mobile
- **Interactive Elements**: Hover effects, loading states, and feedback
- **Color-coded Test Types**: Visual indicators for different test categories
- **File Explorer**: Tree-like structure for easy navigation
- **Syntax Highlighting**: Beautiful code display with proper formatting

## 🔒 Security Features

- **Helmet.js**: Security headers and protection
- **CORS Configuration**: Proper cross-origin handling
- **Input Validation**: Server-side validation for all inputs
- **Error Handling**: Graceful error handling with user feedback

## 🚀 Deployment

### Local Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

### Environment Variables for Production

- Set `NODE_ENV=production`
- Use strong, unique API keys
- Configure proper CORS origins

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

MIT License - see LICENSE file for details

## 🆘 Troubleshooting

### Common Issues

1. **GitHub API Errors**

   - Check your GitHub token permissions
   - Ensure the token has `repo` access

2. **AI Generation Fails**

   - Verify your Gemini API key
   - Check API quota limits
   - Application has fallback test cases

3. **Port Conflicts**

   - Change PORT in .env file
   - Kill processes using ports 3000/5000

4. **Build Errors**
   - Clear node_modules and reinstall
   - Check Node.js version (16+ required)

## 🎯 Demo Features

The application demonstrates:

- Modern React development practices
- AI integration with fallback systems
- GitHub API integration
- Clean, responsive UI/UX
- Real-time feedback and notifications
- Automated PR creation
- Syntax highlighting and code display

## 📊 Performance

- **Lazy Loading**: Components load on demand
- **Caching**: File contents are cached to reduce API calls
- **Optimized Bundles**: Production builds are optimized
- **Efficient State Management**: Minimal re-renders with proper state structure

---

**Built with ❤️ for modern web development and AI integration**
