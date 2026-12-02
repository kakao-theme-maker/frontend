// src/api/designComponents.ts
import { api, buildFormData } from './client'
import type { ComponentType, DesignComponent } from './types'

// 이미지 업로드 (multipart: request + image) -> 디자인 컴포넌트 생성
// 서버의 request part는 isPublic만 받는다. 이미지가 쓰일 슬롯(typeCode)은 업로드가 아니라
// 테마 수정(PUT /api/themes/{id}) 때 typeCode 이름의 파일 part로 연결한다.
export const createDesignComponent = (image: File, isPublic = false) =>
  api
    .post<DesignComponent>(
      '/api/design-components',
      buildFormData({ key: 'request', value: { isPublic } }, { key: 'image', value: image }),
    )
    .then((response) => response.data)

// 이미지 종류 전체 조회
export const getComponentTypes = () =>
  api.get<ComponentType[]>('/api/component-types').then((response) => response.data)

// 디자인 컴포넌트 비활성화(삭제) - 글 올리기 실패 시 방금 업로드한 이미지를 정리할 때 사용
export const deleteDesignComponent = (id: number) =>
  api.delete<void>(`/api/design-components/${id}`).then((response) => response.data)

// 디자인 컴포넌트 한 건 조회 (활성 컴포넌트만, 비활성이면 404)
export const getDesignComponent = (id: number) =>
  api.get<DesignComponent>(`/api/design-components/${id}`).then((response) => response.data)
