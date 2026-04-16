/**
 * Story data structure
 */
export interface Story {
  id: string
  image: string // base64 encoded image
  createdAt: number // timestamp
}

/**
 * Image compression constraints
 */
export const IMAGE_CONSTRAINTS = {
  MAX_WIDTH: 1080,
  MAX_HEIGHT: 1920,
  QUALITY: 0.7, // 0.6-0.8 range
  FORMAT: 'image/jpeg' as const,
} as const

/**
 * Story storage constraints
 */
export const STORY_CONSTRAINTS = {
  MAX_STORIES: 5,
  TTL_HOURS: 24,
  TTL_MS: 24 * 60 * 60 * 1000,
} as const

/**
 * Local storage keys
 */
export const STORAGE_KEYS = {
  STORIES: 'stories_24hr',
} as const
