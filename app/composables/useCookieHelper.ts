import { useCookie } from '#app'

export const useCookieHelper = () => {
  const baseOptions = {
    path: '/',
    sameSite: 'strict' as const,
    secure: true,
  }

  // save identifier ke coookie
  const saveIdentifier = (identifier: string) => {
    console.log('identifier', identifier)
    const identifierCookie = useCookie<string>('identifier', {
      ...baseOptions,
      maxAge: 60 * 60 * 24,
    })

    identifierCookie.value = identifier
  }

  // get identifier dari cookie
  const getIdentifier = (): string | null => {
    if (typeof window === 'undefined') return null
    return useCookie('identifier').value ?? null
  }

  return {
    saveIdentifier,
    getIdentifier,
  }
}
