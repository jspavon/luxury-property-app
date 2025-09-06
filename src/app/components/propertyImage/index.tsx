'use client'

import { useState } from 'react'
import Image from 'next/image'
import styles from './PropertyImage.module.css'

interface PropertyImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  priority?: boolean
  fill?: boolean
  sizes?: string
}

const PropertyImage = ({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  fill = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
}: PropertyImageProps) => {
  const [hasError, setHasError] = useState(false)

  const handleError = () => {
    setHasError(true)
  }

  // Usar placeholder si hay error o src está vacío
  const imageSrc = hasError || !src ? 'https://img.jamesedition.com/listing_images/2025/05/23/12/04/27/ef82217e-f729-4517-bb41-d8f75895029d/je/2200xxs.jpg' : src

  return (
    <div className={`${styles.imageContainer} ${className}`}>
      <Image
        src={imageSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        className={styles.image}
        priority={priority}
        sizes={sizes}
        onError={handleError}
      />
    </div>
  )
}

export default PropertyImage