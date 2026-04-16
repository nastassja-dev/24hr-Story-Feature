import { useStory24hr } from './hooks/useStory24hr'
import { StoryList } from './components/StoryList'
import './App.scss'

function App() {
  const { stories, loading, error, uploadStory, deleteStory } = useStory24hr()

  return (
    <div className="app">
      <header className="app-header">
        <h1>24hr Stories</h1>
        <p>Share moments that disappear in 24 hours</p>
      </header>

      <main className="app-main">
        <StoryList
          stories={stories}
          onDelete={deleteStory}
          onUpload={uploadStory}
          loading={loading}
          error={error}
        />
      </main>

      <footer className="app-footer">
        <p>Created with React • TypeScript • SCSS</p>
      </footer>
    </div>
  )
}

export default App