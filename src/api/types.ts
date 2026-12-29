// src/api/types.ts
export type Platform = 'ANDROID' | 'IOS'

export interface PageParams {
  page?: number
  size?: number
  sort?: string[]
}

export type UserRole = 'GUEST' | 'USER' | 'ADMIN'

// 내 정보 (GET /api/users/me, 스웨거 UserResponseDto - camelCase)
export interface UserResponse {
  userEmail: string
  profileImage: string
  profileImageName: string
  name: string
  introduce?: string
  publicUserId: string
  createdAt: string
  followers: number
  following: number
  uploads: number
  gender: 'male' | 'female'
  birth: string
  // 서버가 내려주는 권한 (게스트도 /api/users/me가 200으로 오므로 이 값으로 구분)
  role: UserRole
}

// 일부 사용자 API가 감싸서 내려주는 공통 응답 (CustomResponseUserResponseDto 등)
export interface CustomResponse<T> { status: number; message: string; data: T }

// Spring Data Page 응답 (목록 대부분은 배열만 오고, Page로 내려주는 API에만 사용)
export interface PageResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  numberOfElements: number
  first: boolean
  last: boolean
  empty: boolean
}

// 팔로워/팔로잉 목록의 사용자 (GET /api/users/{publicUserId}/followers, /following)
export interface FollowUser {
  publicUserId: string
  name: string | null
  profileImage: string | null
  // 내가 이 사용자를 팔로우하는지
  isFollowing: boolean
}
// 팔로워/팔로잉 목록 조회 파라미터 (정렬은 최근 팔로우 순 고정, keyword는 이름 부분 일치)
export interface FollowListParams extends Omit<PageParams, 'sort'> {
  keyword?: string
}

// PATCH /api/users/me (생략하거나 null이면 기존 값 유지, introduce를 빈 문자열로 보내면 소개 비움)
export interface UserProfileUpdateRequest { name?: string; introduce?: string }
// PATCH /api/users/me/password
export interface ChangePasswordRequest { currentPassword: string; newPassword: string }

// 댓글 (GET /api/posts/{postId}/comments)
export interface CommentResponse {
  commentId: number
  userEmail: string
  userName: string
  profileImageUrl?: string
  content: string
  likeCount: number
  createdAt: string
  isLiked: boolean
}
export interface CommentCreate { content: string }

// 디자인 컴포넌트(업로드한 이미지) 응답 (스웨거 DesignComponentDto - camelCase)
export interface DesignComponent {
  designComponentId: number
  publicUserId: string
  imageUrl: string
  createdAt: string
  updatedAt: string
  isPublic: boolean
}

// 이미지 종류 (GET /api/component-types, 스웨거 ComponentTypeDto)
export type PlatformScope = 'common' | 'android' | 'ios'
export interface ComponentType {
  componentTypeId: number
  typeCode: string
  name: string
  explain: string
  platformScope: PlatformScope
}

// 테마 목록 항목 (스웨거 ThemeComponentDto)
export interface ThemeStyle {
  colorStyleId: number
  color: string
}
export interface ThemeImage {
  designComponentId: number
}
export interface Theme {
  themeComponentId: number
  userEmail: string
  themeName: string
  versionNumber: string
  versionName: string
  isDone: boolean
  isPublic: boolean
  createdAt: string
  previewImageUrl: string
  styles: ThemeStyle[]
  images: ThemeImage[]
}

// 말풍선 인셋 (이미지가 늘어나는 위치와 내용 여백)
export interface Inset {
  top: number
  left: number
  bottom: number
  right: number
  stretchX: number
  stretchY: number
}

// 테마 상세 (GET /api/themes/{id}, POST /api/themes 응답 - typeCode/styleCode별 맵)
export interface TypeCodeInfo {
  designComponentId: number
  imageUrl: string
  platformScope: PlatformScope
  typeCodeGroup: string
  typeCodeGroupName: string
  inset?: Inset | null
}
export interface StyleCodeInfo {
  color: string
  alpha: number
  platformScope: PlatformScope
}
export interface ThemeDetailResponse {
  themeComponentId: number
  themeName: string
  typeCodes: Record<string, TypeCodeInfo>
  styleCodes: Record<string, StyleCodeInfo>
}

// 테마 수정 요청 (PUT /api/themes/{id}) - 바꿀 항목만 담는다
// 이미지 파일은 JSON이 아니라 typeCode 이름의 multipart part로 전달하므로 여기서는 inset만 다룸
export interface ThemeImageUpdateRequest {
  inset?: Partial<Inset>
}
export interface ThemeStyleUpdateRequest {
  color: string
  alpha: number
}
export interface ThemeUpdateRequest {
  themeName?: string
  typeCodes?: Record<string, ThemeImageUpdateRequest>
  styleCodes?: Record<string, ThemeStyleUpdateRequest>
  // 이미지 연결을 제거할 typeCode 목록 (같은 typeCode로 파일을 함께 보내면 400)
  deleteTypeCodes?: string[]
}

// 테마 빌드 (POST /api/themes/{id}/builds, GET /api/theme-builds/{buildId})
export type BuildId = number
export type BuildStatus = 'RUNNING' | 'SUCCESS' | 'FAILED'
export interface ThemeBuildCreateResponse {
  buildId: BuildId
  themeComponentId: number
  platform: Platform
  status: BuildStatus
}
// downloadUrl은 성공해도 null이므로 GET /api/themes/{id}/download 로 따로 받아야 함
export interface ThemeBuildStatus {
  status: BuildStatus
}
export interface ThemeDownloadResponse {
  downloadUrl: string
}

export interface TagCreate { tagName: string }
export interface TagResponse { tagId: number; tagName: string }

// 테마 게시글 목록 정렬 기준 (테마 게시글 목록은 sort_type, 디자인 게시글 목록은 sortType 파라미터)
export type BoardSortType = 'CREATED_ASC' | 'CREATED_DESC' | 'PREFER_ASC' | 'PREFER_DESC'

// 테마 게시글 목록 조회 파라미터 (정렬은 sort가 아니라 sort_type 사용)
export interface BoardListParams {
  page?: number
  size?: number
  keyword?: string
  sort_type?: BoardSortType
}

// 테마 게시글 작성 요청 (multipart의 boardInfo part, 서버 DTO와 같은 camelCase)
// publicFlag를 보내지 않으면 서버가 false(비공개)로 저장한다.
export interface ThemeBoardCreate {
  title: string
  content: string
  themeComponentId: number
  postTags?: TagCreate[]
  publicFlag?: boolean
}

// 테마 게시글 수정 요청 (multipart의 boardInfo part, 스웨거 ThemeBoardUpdateDto)
// 연결된 테마(themeComponentId)는 바꿀 수 없고, postTags는 보낸 목록으로 전체 덮어쓴다.
export interface ThemeBoardUpdate {
  title?: string
  content?: string
  postTags?: TagCreate[]
  publicFlag?: boolean
}
// 테마 게시글 목록 항목 (스웨거 ThemeBoardPreviewDto - camelCase)
export interface ThemeBoardPreview {
  postId: number
  themeComponentId: number
  title: string
  previewImageUrl: string
  userEmail: string
  createdAt: string
  prefers: number
}

// 테마 게시글 상세 목록 항목 (스웨거 ThemeBoardDetailDto 중 목록에서 쓰는 필드 - camelCase, 비로그인도 조회 가능)
export interface ThemeBoardDetailItem {
  postId: number
  themeComponentId: number
  title: string
  previewImageUrl: string[]
  userEmail: string
  createdAt: string
  prefers: number
}

// 내 게시글 / 좋아요한 게시글 (스웨거 UserPostListResponseDto - camelCase)
export type PostType = 'THEME_BOARD'
export interface UserPostParams extends PageParams {
  postType?: PostType
}
export interface UserPost {
  postId: number
  postType: PostType
  title: string
  content: string
  tags: { tagId: number; tagName: string }[]
  previewImageUrl: string[]
  createdAt: string
  updatedAt: string
  authorName: string
  authorProfileImageUrl: string
  prefers: number
  comments: number
  preferred: boolean
  bookmarked: boolean
}
// 테마 게시글 상세 (스웨거 ThemeBoardDetailDto - camelCase)
export interface ThemeBoardDetail {
  postId: number
  title: string
  content: string
  themeComponentId: number
  userEmail: string
  userName: string
  // 작성자의 공개 ID (팔로우 API에 사용)
  authorPublicId: string
  createdAt: string
  previewImageUrl: string[]
  prefers: number
  comments: number
  tags: TagResponse[]
  liked: boolean
  bookmarked: boolean
  following: boolean
  profileImage: string
}

// ---- 디자인 에셋 게시글 (서버 DesignBoardDto와 동일, camelCase) ----
export interface DesignComponentMapping {
  designComponentId: number
  typeCodes: string[]
}
export interface BoardComponentType {
  componentTypeId: number
  typeCode: string
  name: string
}
// 디자인 게시글 목록 조회 파라미터 (정렬은 sort_type이 아니라 sortType, 서버 기준)
export interface DesignBoardListParams {
  page?: number
  size?: number
  keyword?: string
  typeCode?: string
  sortType?: BoardSortType
}
// 디자인 게시글 작성 요청 (multipart의 boardInfo part)
export interface DesignBoardCreate {
  title: string
  content: string
  designComponentMappings: DesignComponentMapping[]
  publicFlag?: boolean
  postTags?: TagCreate[]
}
export interface DesignBoardPreview {
  postId: number
  title: string
  previewImageUrl: string
  userEmail: string
  createdAt: string
  prefers: number
  componentTypes: BoardComponentType[]
}
export interface DesignBoardDetail {
  postId: number
  title: string
  content: string
  userEmail: string
  userName: string
  // 작성자의 공개 ID (팔로우 API에 사용)
  authorPublicId: string
  createdAt: string
  previewImageUrl: string[]
  prefers: number
  comments: number
  tags: TagResponse[]
  liked: boolean
  bookmarked: boolean
  following: boolean
  profileImage: string
  componentTypes: BoardComponentType[]
  designComponentMappings: DesignComponentMapping[]
}

// ---- 로컬 인증 (서버 UserAuthController) ----
export interface LocalLoginRequest { email: string; password: string }
export interface SignUpRequest { email: string; password: string }
// 토큰은 httpOnly 쿠키로도 내려오므로 프론트에서 따로 저장하지 않는다
export interface UserAuthResponse { accessToken: string; refreshToken: string }
