import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Sage paper by day, evergreen under the canopy by night.
const { theme, problems } = makeColors({
  label: 'Forest moss',
  roles: { accent: '#4f8a3c', danger: '#b5443a', success: '#2f9a72', warning: '#b07d1e', pro: '#7a5c9a' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e3e8d8',
        'surface-1': '#eaeee0',
        'surface-2': '#f3f5ea',
        'text-primary': '#1e261b',
        'text-secondary': '#414c3b',
        'text-muted': '#586351',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#141a14',
        'surface-1': '#1a211a',
        'surface-2': '#1e251d',
        'surface-3': '#222a21',
        'text-primary': '#e6ecdc',
        'text-secondary': '#c2cbb6',
        'text-muted': '#9ca790',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
