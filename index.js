import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import path from 'node:path'

// Linked plugins execute from their source directory, outside DSH's module tree.
// Resolve Schemastery from the app archive when no local dependency exists.
const localRequire = createRequire(import.meta.url)
let Schema
try {
  const loaded = localRequire('@deepseek-ai/schemastery')
  Schema = loaded.default || loaded
} catch (error) {
  if (!process.resourcesPath) throw error
  const appRequire = createRequire(path.join(process.resourcesPath, 'app.asar', 'dsh', 'package.json'))
  const loaded = appRequire('@deepseek-ai/schemastery')
  Schema = loaded.default || loaded
}

export const name = '@local/dsh-theme-gruvbox'

/**
 * User-editable fields. Volatile fields are the only ones a settings page may
 * write; they persist into the profile's cordis.patch.yml, keyed by the loader
 * row id (`dsh-theme-gruvbox`).
 */
export const Config = Schema.object({
  preset: Schema.string().default('gruvbox').volatile(),
  uiFont: Schema.string().default('').volatile(),
  codeFont: Schema.string().default('').volatile(),
  // 0 = leave DSH's own body size alone.
  fontSize: Schema.number().default(0).volatile(),
  overridesLight: Schema.dict(Schema.string()).default({}).volatile(),
  overridesDark: Schema.dict(Schema.string()).default({}).volatile(),
})

/** Volatile fields are reference objects on the Host side; plain values are not. */
function readField(value) {
  if (value && typeof value.get === 'function') {
    try { return value.get() } catch { return undefined }
  }
  return value
}

/**
 * Font families installed on this machine, for the Client half's picker.
 * Windows keeps them in one registry key; the value names carry a "(TrueType)"
 * style suffix that is stripped. Enumerated once per process.
 */
let fontCache
function installedFonts() {
  if (fontCache) return fontCache
  if (process.platform !== 'win32') return (fontCache = [])
  try {
    const output = execFileSync('reg.exe', ['query', 'HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\Fonts'], {
      encoding: 'utf8',
      windowsHide: true,
    })
    const families = output
      .split(/\r?\n/)
      .map(line => line.match(/\s{2,}(.+?)\s+REG_/i)?.[1])
      .filter(Boolean)
      .map(entry => entry.replace(/\s*\([^)]*\)\s*$/, '').trim())
      .filter(entry => entry && !/\.(ttf|otf|ttc|fon)$/i.test(entry))
    fontCache = [...new Set(families)].sort((left, right) => left.localeCompare(right))
    return fontCache
  } catch {
    return (fontCache = [])
  }
}

export function apply(ctx, config) {
  // The plugin ships its own settings page; suppressing the automatic form keeps
  // these fields from rendering twice under Built-in plugins.
  ctx.inject(['settings'], child => child.effect(() => child.settings.configure({ auto: false }, ctx.fiber)))

  ctx.on('webserver/index-inject', table => {
    const uiFont = String(readField(config?.uiFont) || '').trim()
    const codeFont = String(readField(config?.codeFont) || '').trim()
    const declarations = []
    if (uiFont) declarations.push('--dsh-font-family-text:' + uiFont)
    if (codeFont) declarations.push('--dsh-font-family-code:' + codeFont)
    if (declarations.length) table.push({ kind: 'style', placement: 'head', text: 'html:root{' + declarations.join(';') + '}' })

    const fonts = installedFonts()
    if (fonts.length) table.push({ kind: 'global', name: '__DSH_GRUVBOX_FONTS__', value: fonts })
  }, { prepend: true })
}
