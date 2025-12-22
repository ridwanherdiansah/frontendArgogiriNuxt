import { useInitialData } from './service/useInitialData'

export const useBoosData = async (
  onProgress?: (done: number, total: number) => void
): Promise<boolean> => {
  const totalSteps = 1
  let done = 0
  const report = () => onProgress?.(++done, totalSteps)

  const { initialGuestFetch } = useInitialData()
  try {
    const rawInitialGuest = await initialGuestFetch()
    console.log('initialGuest', rawInitialGuest)
    // await setInitialGuest(reqDataInital);
    report()

    return true
  } catch (error: any) {
    console.error('failed get initial booting ', error)
    return false // gagal
  }
}
