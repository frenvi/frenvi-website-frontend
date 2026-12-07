import { useEffect } from 'react'

function ScriptWidget({ src, mountId }) {
  useEffect(() => {
    if (document.getElementById(`${mountId}-root`)) return
    const s = document.createElement('script')
    s.src = src
    document.body.appendChild(s)
    return () => s.remove()
  }, [src, mountId])

  return <div id={mountId}></div>
}

export default ScriptWidget
