import type { Story } from '../data/types'
import { STORAGE_KEYS, STORY_CONSTRAINTS } from '../data/types'

/**
 * Check if a story has expired (TTL exceeded)
 */
export function isStoryExpired(createdAt: number): boolean {
  const now = Date.now()
  const age = now - createdAt
  return age > STORY_CONSTRAINTS.TTL_MS
}

/**
 * Get all active (non-expired) stories from localStorage
 */
export function getActiveStories(): Story[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.STORIES)
    if (!stored) return []

    const stories: Story[] = JSON.parse(stored)

    // Filter out expired stories
    const active = stories.filter((story) => !isStoryExpired(story.createdAt))

    // Update storage with active stories only
    if (active.length !== stories.length) {
      localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(active))
    }

    return active
  } catch (error) {
    console.error('Failed to get stories:', error)
    return []
  }
}

/**
 * Add a new story to localStorage with file size check
 * Returns true if added, false if limit reached
 */
export function addStory(story: Story): boolean {
  try {
    const stories = getActiveStories()

    // Check max stories limit
    if (stories.length >= STORY_CONSTRAINTS.MAX_STORIES) {
      console.warn(`Maximum ${STORY_CONSTRAINTS.MAX_STORIES} stories reached`)
      return false
    }

    stories.push(story)
    localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(stories))
    return true
  } catch (error) {
    console.error('Failed to add story:', error)
    return false
  }
}

/**
 * Delete a specific story by ID
 */
export function deleteStory(id: string): boolean {
  try {
    const stories = getActiveStories()
    const filtered = stories.filter((story) => story.id !== id)

    if (filtered.length === stories.length) {
      return false // Story not found
    }

    localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(filtered))
    return true
  } catch (error) {
    console.error('Failed to delete story:', error)
    return false
  }
}

/**
 * Clear all stories from localStorage
 */
export function clearAllStories(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.STORIES)
  } catch (error) {
    console.error('Failed to clear stories:', error)
  }
}

/**
 * Get approximate storage size of all stories (bytes)
 */
export function getStorageSize(): number {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.STORIES)
    if (!stored) return 0
    return new Blob([stored]).size
  } catch (error) {
    console.error('Failed to get storage size:', error)
    return 0
  }
}
