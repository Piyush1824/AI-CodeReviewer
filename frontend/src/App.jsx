import { useState } from 'react'
import EditorModule from 'react-simple-code-editor'
import prism from 'prismjs'
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import axios from 'axios'
import 'highlight.js/styles/github-dark.css'
import 'prismjs/themes/prism-tomorrow.css'
import './App.css'

const Editor = EditorModule.default
const API_URL = 'http://localhost:3000/ai/get-review'

function App() {
  const [code, setCode] = useState('Paste your code here.')
  const [review, setReview] = useState('')
  const [error, setError] = useState('')
  const [isReviewing, setIsReviewing] = useState(false)

  async function reviewCode() {
    if (!code.trim()) {
      setError('Add some code before requesting a review.')
      return
    }

    setError('')
    setIsReviewing(true)

    try {
      const response = await axios.post(API_URL, { code })
      setReview(response.data)
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.response?.data ||
          'Unable to generate a review. Confirm that the backend is running and try again.',
      )
    } finally {
      setIsReviewing(false)
    }
  }

  return (
    <main className="app-shell">
      <section className="panel editor-panel" aria-labelledby="editor-title">
        <header className="panel-header">
          <div>
        
            <h1 id="editor-title">Code editor</h1>
          </div>
          <span className="language-badge">JavaScript</span>
        </header>

        <div className="editor-wrapper">
          <Editor
            value={code}
            onValueChange={setCode}
            highlight={(value) => prism.highlight(value, prism.languages.javascript, 'javascript')}
            padding={20}
            textareaId="code-editor"
            aria-label="Code to review"
            style={{ fontFamily: 'var(--font-mono)', fontSize: 14 }}
          />
        </div>

        <footer className="editor-footer">
          <span>{code.split('\n').length} lines</span>
          <button type="button" onClick={reviewCode} disabled={isReviewing}>
            {isReviewing ? 'Reviewing…' : 'Review code'}
          </button>
        </footer>
      </section>

      <section className="panel review-panel" aria-labelledby="review-title" aria-live="polite">
        <header className="panel-header">
          <div>
            <p className="eyebrow">AI analysis</p>
            <h2 id="review-title">Review</h2>
          </div>
          {isReviewing && <span className="status">Analyzing</span>}
        </header>

        <div className="review-content">
          {error ? (
            <div className="message message-error" role="alert">{error}</div>
          ) : review ? (
            <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{review}</ReactMarkdown>
          ) : (
            <div className="empty-state">
              <span className="empty-state-icon">✦</span>
              <h3>Your review will appear here</h3>
              <p>Write or paste JavaScript on the left, then select “Review code”.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}

export default App
