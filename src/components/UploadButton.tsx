import React, { useRef } from 'react'

interface UploadButtonProps {
  onUpload: (file: File) => Promise<boolean>
  loading?: boolean
  disabled?: boolean
}

/**
 * Button for uploading image files
 */
export function UploadButton({
  onUpload,
  loading = false,
  disabled = false,
}: UploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClick = () => {
    inputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      await onUpload(file)
      // Reset input
      if (inputRef.current) {
        inputRef.current.value = ''
      }
    }
  }

  return (
    <>
      <button
        className="upload-button"
        onClick={handleClick}
        disabled={loading || disabled}
        aria-label="Upload story"
        title="Upload a new story"
      >
        <span className="upload-icon">+</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        aria-hidden="true"
      />
    </>
  )
}
