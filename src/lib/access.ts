import type { Access } from 'payload'

export const signedIn: Access = ({ req }) => Boolean(req.user)

export const visibleOrSignedIn: Access = ({ req }) =>
  req.user ? true : { visible: { equals: true } }
