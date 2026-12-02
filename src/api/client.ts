// src/api/client.ts
import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL as string | undefined


export const api = axios.create({
  baseURL,
  withCredentials: true,
  paramsSerializer: { indexes: null },
})

let onAuthFailure: (() => void) | null = null
// 토큰 재발급 실패 시 실행할 콜백 등록
export const setAuthFailureHandler = (fn: () => void) => { onAuthFailure = fn }

const bare = axios.create({ baseURL, withCredentials: true })
let refreshing: Promise<void> | null = null

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean }

api.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config as RetryConfig | undefined
    const isAuthCall = original?.url?.includes('/api/auth/') || original?.url?.includes('/api/guest-tokens')

    if (error.response?.status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true
      try {
        // 이미 재발급 중이면 그 요청이 끝나길 같이 기다림 (재발급 요청을 한 번만 보내려고)
        if (!refreshing) {
          refreshing = bare.post('/api/auth/reissue').then(() => undefined).finally(() => { refreshing = null })
        }
        await refreshing
        return api(original)
      } catch {
        onAuthFailure?.()
      }
    }
    return Promise.reject(error)
  },
)

// JSON(Blob)과 파일을 담은 multipart FormData 생성
export function buildFormData(
  json: { key: string; value: unknown },
  file?: { key: string; value?: File | Blob | null },
): FormData {
  const fd = new FormData()
  fd.append(json.key, new Blob([JSON.stringify(json.value)], { type: 'application/json' }))
  if (file?.value) fd.append(file.key, file.value)
  return fd
}

// 테마 수정용 multipart FormData 생성 (request: JSON part, typeCode 이름: 이미지 파일 part)
export function buildMultipartForm(json: unknown, files: Record<string, File> = {}): FormData {
  const fd = new FormData()
  fd.append('request', new Blob([JSON.stringify(json)], { type: 'application/json' }))
  for (const [typeCode, file] of Object.entries(files)) fd.append(typeCode, file)
  return fd
}