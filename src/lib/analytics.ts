type Umami = { track: (event: string, data?: Record<string, string>) => void }

export const track = (event: string, data?: Record<string, string>) => {
  const { umami } = window as Window & { umami?: Umami }
  umami?.track(event, data)
}
