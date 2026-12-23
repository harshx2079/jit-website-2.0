import type { SelectField } from 'payload'

import { iconOptions } from '../lib/icons'

export const iconField = (overrides: Partial<SelectField> = {}): SelectField =>
  ({
    name: 'icon',
    type: 'select',
    options: iconOptions.map((o) => ({ label: o.label, value: o.value })),
    ...overrides,
  }) as SelectField
