/**
 * Touch event utilities for swipe gestures
 */

export interface TouchStartEvent {
  startX: number
  startY: number
  startTime: number
}

export interface SwipeGesture {
  direction: 'left' | 'right' | 'up' | 'down' | 'none'
  distance: number
  duration: number
}

const MIN_SWIPE_DISTANCE = 30 // pixels
const MAX_SWIPE_TIME = 500 // milliseconds

/**
 * Detect swipe direction based on touch start and end positions
 */
export function detectSwipe(
  startEvent: TouchStartEvent,
  endX: number,
  endY: number
): SwipeGesture {
  const deltaX = endX - startEvent.startX
  const deltaY = endY - startEvent.startY
  const duration = Date.now() - startEvent.startTime

  const absDeltaX = Math.abs(deltaX)
  const absDeltaY = Math.abs(deltaY)
  const distance = Math.sqrt(absDeltaX * absDeltaX + absDeltaY * absDeltaY)

  // Too slow = no swipe
  if (duration > MAX_SWIPE_TIME) {
    return { direction: 'none', distance, duration }
  }

  // Too short = no swipe
  if (distance < MIN_SWIPE_DISTANCE) {
    return { direction: 'none', distance, duration }
  }

  // Determine direction
  let direction: 'left' | 'right' | 'up' | 'down' | 'none' = 'none'

  if (absDeltaX > absDeltaY) {
    // Horizontal swipe
    direction = deltaX > 0 ? 'right' : 'left'
  } else {
    // Vertical swipe
    direction = deltaY > 0 ? 'down' : 'up'
  }

  return { direction, distance, duration }
}

/**
 * Create touch event handler for swipe detection
 */
export function createTouchHandler(
  onSwipe: (gesture: SwipeGesture) => void
): {
  onTouchStart: (e: React.TouchEvent) => void
  onTouchEnd: (e: React.TouchEvent) => void
} {
  let touchStart: TouchStartEvent | null = null

  return {
    onTouchStart: (e: React.TouchEvent) => {
      const touch = e.touches[0]
      touchStart = {
        startX: touch.clientX,
        startY: touch.clientY,
        startTime: Date.now(),
      }
    },
    onTouchEnd: (e: React.TouchEvent) => {
      if (!touchStart) return

      const touch = e.changedTouches[0]
      const gesture = detectSwipe(touchStart, touch.clientX, touch.clientY)
      onSwipe(gesture)
      touchStart = null
    },
  }
}
