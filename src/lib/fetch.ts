import ky from "ky"

export const api = ky.create({
    prefix: process.env.NEXT_PUBLIC_API_ENDPOINT ?? "http://localhost:7200",
    credentials: "include"
})

export const fetcher = {
    get: <T>(url: string) => api.get(url).json<T>(),
    post: <T>(url: string, data?: unknown) => api.post(url, { json: data }).json<T>(),
    put: <T>(url: string, data?: unknown) => api.put(url, { json: data }).json<T>(),
    patch: <T>(url: string, data?: unknown) => api.patch(url, { json: data }).json<T>(),
    query: <T>(url: string, data?: unknown) => api.query(url, { json: data }).json<T>(),
    delete: (url: string) => api.delete(url)
} as const

type Arg<Body> = { arg: Body }

export const mutator = {
    post: <T, B = unknown>(url: string, { arg }: Arg<B>) => fetcher.post<T>(url, arg),
    put: <T, B = unknown>(url: string, { arg }: Arg<B>) => fetcher.put<T>(url, arg),
    patch: <T, B = unknown>(url: string, { arg }: Arg<B>) => fetcher.patch<T>(url, arg),
    query: <T, B = unknown>(url: string, { arg }: Arg<B>) => fetcher.query<T>(url, arg),
    delete: (url: string) => fetcher.delete(url)
} as const
