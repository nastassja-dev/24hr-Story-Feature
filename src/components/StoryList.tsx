import React, { useState } from 'react'
import type { Story } from '../data/types'
import { StoryCard } from './StoryCard'
import { UploadButton } from './UploadButton'
import { createTouchHandler } from '../utils/touch'

interface StoryListProps {
  stories: Story[]
  onDelete: (id: string) => void
  onUpload: (file: File) => Promise<boolean>
  loading?: boolean
  error?: string | null
}

/**
 * Horizontal scrollable list of story cards with upload button
 */
export function StoryList({
  stories,
  onDelete,
  onUpload,
  loading = false,
  error = null,
}: StoryListProps) {
  const [selectedStoryId, setSelectedStoryId] = useState<string | null>(null)
  const scrollContainerRef = React.useRef<HTMLDivElement>(null)

  // Swipe handler for horizontal navigation
  const { onTouchStart, onTouchEnd } = createTouchHandler((gesture) => {
    if (gesture.direction === 'left' && scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft += 100
    } else if (gesture.direction === 'right' && scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft -= 100
    }
  })

  return (
    <div className="story-list-container">
      {error && <div className="story-error">{error}</div>}

      <div
        className="story-list"
        ref={scrollContainerRef}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <UploadButton
          onUpload={onUpload}
          loading={loading}
          disabled={loading}
        />

        {stories.length === 0 ? (
          <div className="story-empty">
            <p>No stories yet. Click + to add one!</p>
          </div>
        ) : (
          stories.map((story) => (
            <StoryCard
              key={story.id}
              story={story}
              onDelete={onDelete}
              onClick={() => setSelectedStoryId(story.id)}
            />
          ))
        )}
      </div>

      {/* Story detail modal (optional - for swiping through) */}
      {selectedStoryId && (
        <StoryDetailModal
          onClose={() => setSelectedStoryId(null)}
          stories={stories}
          currentIndex={stories.findIndex((s) => s.id === selectedStoryId)}
        />
      )}
    </div>
  )
}

interface StoryDetailModalProps {
  onClose: () => void
  stories: Story[]
  currentIndex: number
}

/**
 * Full-screen modal for viewing and swiping through stories
 */
function StoryDetailModal({
  onClose,
  stories,
  currentIndex,
}: StoryDetailModalProps) {
  const [index, setIndex] = useState(currentIndex)
  const modalRef = React.useRef<HTMLDivElement>(null)

  const { onTouchStart, onTouchEnd } = createTouchHandler((gesture) => {
    if (gesture.direction === 'left' && index < stories.length - 1) {
      setIndex(index + 1)
    } else if (gesture.direction === 'right' && index > 0) {
      setIndex(index - 1)
    }
  })

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft' && index > 0) {
      setIndex(index - 1)
    } else if (e.key === 'ArrowRight' && index < stories.length - 1) {
      setIndex(index + 1)
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  return (
    <div
      className="story-modal"
      onKeyDown={handleKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      ref={modalRef}
      tabIndex={0}
      role="dialog"
      aria-label="Story detail view"
    >
      <button
        className="story-modal-close"
        onClick={onClose}
        aria-label="Close"
      >
        ×
      </button>

      <img
        src={stories[index].image}
        alt={`Story ${index + 1}`}
        className="story-modal-image"
      />

      <div className="story-modal-controls">
        <button
          className="story-modal-nav story-modal-prev"
          onClick={() => index > 0 && setIndex(index - 1)}
          disabled={index === 0}
          aria-label="Previous story"
        >
          ‹
        </button>

        <span className="story-modal-counter">
          {index + 1} / {stories.length}
        </span>

        <button
          className="story-modal-nav story-modal-next"
          onClick={() => index < stories.length - 1 && setIndex(index + 1)}
          disabled={index === stories.length - 1}
          aria-label="Next story"
        >
          ›
        </button>
      </div>
    </div>
  )
}
