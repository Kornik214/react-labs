import { useState } from 'react'
import { StopListContext } from './stopListContext.js'

/** Провайдер стоп-листа. На початку стоп-лист порожній. */
export default function StopListProvider({ children }) {
  const [stopped, setStopped] = useState([])

  function toggle(name) {
    setStopped((current) =>
      current.includes(name)
        ? current.filter((stoppedName) => stoppedName !== name)
        : [...current, name],
    )
  }

  return (
    <StopListContext value={{ stopped, toggle }}>{children}</StopListContext>
  )
}
