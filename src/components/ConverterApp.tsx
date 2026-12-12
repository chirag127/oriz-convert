import { useEffect, useState } from 'react'
import DataConverter from './DataConverter'
import UnitConverter from './UnitConverter'
import BaseConverter from './BaseConverter'
import ColorConverter from './ColorConverter'
import { TOOLS, type ToolId } from '../lib/tools'

const isTool = (s: string): s is ToolId => TOOLS.some((t) => t.id === s)

export default function ConverterApp() {
  const [tool, setTool] = useState<ToolId>('data')

  useEffect(() => {
    const sync = () => {
      const h = location.hash.slice(1)
      if (isTool(h)) setTool(h)
    }
    sync()
    addEventListener('hashchange', sync)
    return () => removeEventListener('hashchange', sync)
  }, [])

  const pick = (id: ToolId) => {
    setTool(id)
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <section className="mt-6">
      <div className="tool-grid" role="tablist" aria-label="Converter type">
        {TOOLS.map((t) => (
          <button
            key={t.id}
            role="tab"
            className="tool-card"
            aria-selected={tool === t.id}
            aria-controls={`panel-${t.id}`}
            id={`tab-${t.id}`}
            onClick={() => pick(t.id)}
          >
            <span className="tool-card__name">{t.label}</span>
            <span className="tool-card__brief">{t.brief}</span>
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`panel-${tool}`}
        aria-labelledby={`tab-${tool}`}
        className="mt-6 overflow-x-auto rounded-xl border bg-card p-4 shadow-xs sm:p-6"
      >
        {tool === 'data' && <DataConverter />}
        {tool === 'units' && <UnitConverter />}
        {tool === 'bases' && <BaseConverter />}
        {tool === 'color' && <ColorConverter />}
      </div>
    </section>
  )
}
