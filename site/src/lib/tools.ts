export type ToolId = 'data' | 'units' | 'bases' | 'color'

export const TOOLS: { id: ToolId; label: string; brief: string }[] = [
  { id: 'data', label: 'Data converter', brief: 'CSV, JSON, YAML and XML, in any direction. Drop a file or paste text.' },
  { id: 'units', label: 'Unit converter', brief: 'Length, mass, temperature and data sizes.' },
  { id: 'bases', label: 'Number bases', brief: 'Binary, octal, decimal, hex and base 36.' },
  { id: 'color', label: 'Color converter', brief: 'HEX, RGB and HSL with a live swatch.' },
]
