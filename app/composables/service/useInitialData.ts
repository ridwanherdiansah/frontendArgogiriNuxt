import { useCookieHelper } from '../useCookieHelper';

type ResponseFetch<T = unknown> = {
  status: number
  data: T
}

export const useInitialData = () => {
    // get identifier
    const { getIdentifier } = useCookieHelper();

    // check identifier sebelum digunakan
    const checkIdentifier = () => {
        const identifier = getIdentifier();
        if (!identifier) {
        throw new Error('Identifier not found in cookies');
        }
        return identifier;
    };

    const identifier = checkIdentifier()

    // payload 
    const payload = {
        identifier: identifier
    }
    

    // get initialGues
    const initialGuestFetch = async (): Promise<ResponseFetch> => {

        return await $fetch<ResponseFetch>('/api-prod/initialGuest', {
            method: 'POST',
            body: payload,
        })
    }

    return { initialGuestFetch }
}