import React, { useState, useEffect } from 'react'
import type { Story } from '../data/types'
import { isStoryExpired } from '../utils/storage'
import { STORY_CONSTRAINTS } from '../data/types'

interface StoryCardProps {
  story: Story
  onDelete: (id: string) => void
  onClick?: () => void
}

/**
 * Single story card component - displays image with TTL indicator
 */
export function StoryCard({ story, onDelete, onClick }: StoryCardProps) {
  const [timeLeft, setTimeLeft] = useState<string>('')
  const [isExpired, setIsExpired] = useState(false)

  useEffect(() => {
    const updateTimer = () => {
      if (isStoryExpired(story.createdAt)) {
        setIsExpired(true)
        return
      }

      const now = Date.now()
      const age = now - story.createdAt
      const remaining = STORY_CONSTRAINTS.TTL_MS - age

      const hours = Math.floor(remaining / (60 * 60 * 1000))
      const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000))

      setTimeLeft(`${hours}h ${minutes}m`)
    }

    updateTimer()
    const interval = setInterval(updateTimer, 60 * 1000) // Update every minute

    return () => clearInterval(interval)
  }, [story.createdAt])

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDelete(story.id)
  }

  if (isExpired) {
    return null
  }

  return (
    <div
      className="story-card"
      onClick={onClick}
      role="img"
      aria-label={`Story expires in ${timeLeft}`}
    >
      <img
        src={story.image}
        alt="Story"
        className="story-image"
      />
      <div className="story-overlay">
        <span className="story-timer">{timeLeft}</span>
        <button
          className="story-delete"
          onClick={handleDelete}
          aria-label="Delete story"
          title="Delete this story"
        >
          ×
        </button>
      </div>
    </div>
  )
}
