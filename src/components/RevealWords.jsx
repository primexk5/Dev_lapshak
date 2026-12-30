import React from 'react'
import { useInView } from '../hooks/useInView'

/**
 * Staggered word-by-word ink reveal. `lines` is an array of arrays of parts:
 *   [[{ text: 'Engineering products for' }], [{ text: 'web, mobile,', className: 'italic text-accent' }]]
 */
const RevealWords = ({ lines, as = 'span', className = '' }) => {
  const [ref, visible] = useInView(0.15)
  const Component = as
  let index = 0

  return (
    <Component
      ref={ref}
      className={`reveal-words ${visible ? 'visible' : ''} ${className}`}
    >
      {lines.map((parts, li) => (
        <span key={li} className="block">
          {parts.map((part, pi) =>
            part.text.split(' ').map((word, wi) => {
              const i = index++
              return (
                <React.Fragment key={`${li}-${pi}-${wi}`}>
                  <span
                    className={`word-reveal ${part.className || ''}`}
                    style={{ '--i': i }}
                  >
                    {word}
                  </span>
                  {wi < part.text.split(' ').length - 1 ? ' ' : ''}
                </React.Fragment>
              )
            })
          )}
        </span>
      ))}
    </Component>
  )
}

export default RevealWords
