import { useState, useEffect, useCallback } from 'react'
import type { Story } from '../data/types'
import { getActiveStories, addStory as addStoryToStorage, deleteStory as deleteStoryFromStorage } from '../utils/storage'
import { compressImage, isValidImageFile } from '../utils/image'

/**
 * Hook for managing 24-hour stories
 */
export function useStory24hr() {
  const [stories, setStories] = useState<Story[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Load stories on mount
  useEffect(() => {
    const active = getActiveStories()
    setStories(active)
  }, [])

  // Auto-refresh every minute to check for expired stories
  useEffect(() => {
    const interval = setInterval(() => {
      const active = getActiveStories()
      setStories(active)
    }, 60 * 1000) // 1 minute

    return () => clearInterval(interval)
  }, [])

  /**
   * Upload and add a new story
   */
  const uploadStory = useCallback(async (file: File) => {
    setLoading(true)
    setError(null)

    try {
      // Validate file
      if (!isValidImageFile(file)) {
        throw new Error('Please select a valid image file (JPEG, PNG, WebP, GIF)')
      }

      // Compress image
      const base64 = await compressImage(file)

      // Create story object
      const story: Story = {
        id: `story_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        image: base64,
        createdAt: Date.now(),
      }

      // Add to storage
      const success = addStoryToStorage(story)
      if (!success) {
        throw new Error('Cannot add more stories. Maximum limit of 5 reached.')
      }

      // Update state
      setStories((prev) => [...prev, story])
      setLoading(false)
      return true
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to upload story'
      setError(message)
      setLoading(false)
      return false
    }
  }, [])

  /**
   * Delete a story
   */
  const deleteStory = useCallback((id: string) => {
    const success = deleteStoryFromStorage(id)
    if (success) {
      setStories((prev) => prev.filter((story) => story.id !== id))
    }
    return success
  }, [])

  return {
    stories,
    loading,
    error,
    uploadStory,
    deleteStory,
  }
}
