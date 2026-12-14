import React from 'react'

const Tag = ({children}) => {
  return (
    <div className='px-3 py-2 border border-border rounded-3xl text-secondary text-xs font-mono'>{children}</div>
  )
}

export default Tag