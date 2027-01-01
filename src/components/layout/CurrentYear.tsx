'use client'

import { useSyncExternalStore } from 'react'

const noUpdates = () => () => {}
const getYear = () => new Date().getFullYear()

export const CurrentYear = ({ built }: { built: number }) =>
  useSyncExternalStore(noUpdates, getYear, () => built)
