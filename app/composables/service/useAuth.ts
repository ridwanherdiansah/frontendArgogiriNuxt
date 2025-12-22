export const useAuth = () => {

    const loginFetch = async (payload: any) => {

        type loginResponse = {
            status: number,
            message: string,
            identifier: string,
        }

        const result = await $fetch<loginResponse>('/api-prod/login', {
            method: 'POST',
            body: payload,
            headers: {
                'Content-Type': 'application/json'
            }
        })

            return result
    }

    return { loginFetch }
}