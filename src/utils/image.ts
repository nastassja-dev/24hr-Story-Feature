import { IMAGE_CONSTRAINTS } from '../data/types'

/**
 * Compress image using canvas: resize and convert to base64 JPEG
 */
export async function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = (e) => {
      const img = new Image()

      img.onload = () => {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')

        if (!ctx) {
          reject(new Error('Could not get canvas context'))
          return
        }

        // Calculate new dimensions (max 1080x1920, maintain aspect ratio)
        let { width, height } = img
        const maxWidth = IMAGE_CONSTRAINTS.MAX_WIDTH
        const maxHeight = IMAGE_CONSTRAINTS.MAX_HEIGHT

        if (width > height) {
          if (width > maxWidth) {
            height = (height * maxWidth) / width
            width = maxWidth
          }
        } else {
          if (height > maxHeight) {
            width = (width * maxHeight) / height
            height = maxHeight
          }
        }

        canvas.width = width
        canvas.height = height

        // Draw image on canvas
        ctx.drawImage(img, 0, 0, width, height)

        // Convert to base64 JPEG with specified quality
        const base64 = canvas.toDataURL(
          IMAGE_CONSTRAINTS.FORMAT,
          IMAGE_CONSTRAINTS.QUALITY
        )

        resolve(base64)
      }

      img.onerror = () => {
        reject(new Error('Failed to load image'))
      }

      img.src = e.target?.result as string
    }

    reader.onerror = () => {
      reject(new Error('Failed to read file'))
    }

    reader.readAsDataURL(file)
  })
}

/**
 * Validate if file is an image
 */
export function isValidImageFile(file: File): boolean {
  const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  return validTypes.includes(file.type)
}
