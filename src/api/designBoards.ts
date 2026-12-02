// src/api/designBoards.ts
import { api } from './client'
import { createBoardApi } from './boardApi'
import type {
  DesignBoardCreate, DesignBoardDetail, DesignBoardListParams, DesignBoardPreview,
} from './types'

const designBoardApi = createBoardApi<
  DesignBoardListParams, DesignBoardPreview, DesignBoardDetail, DesignBoardCreate
>('/api/design-boards')

// 디자인 게시글 목록 조회
export const getDesignBoards = designBoardApi.list

// 디자인 게시글 상세 조회
export const getDesignBoard = designBoardApi.detail

// 디자인 게시글 작성 (multipart: boardInfo + previewImage)
export const createDesignBoard = designBoardApi.create

// 디자인 게시글 삭제 (내가 쓴 글만)
export const deleteDesignBoard = (postId: number) =>
  api.delete<void>(`/api/design-boards/${postId}`).then((response) => response.data)
