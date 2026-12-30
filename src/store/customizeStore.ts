// src/store/customizeStore.ts
import { create } from 'zustand'
import type { SimpleThemeConfig } from '@/types/theme'
import type { ThemePatch } from '@/utils/themeRequest'

import defaultIcon from '@/assets/images/commonIcoTheme.png'
import defaultMainBGImage from '@/assets/images/mainBgImage.png'
import defaultProfileImage01 from '@/assets/images/profileImg01.png'
import defaultAddFriendImage from '@/assets/images/findBtnAddFriend.png'
import defaultTabBgImage from '@/assets/images/maintabBgImage.png'
import defaultTabFriends from '@/assets/images/maintabIcoFriends.png'
import defaultTabFriendsSelected from '@/assets/images/maintabIcoFriendsSelected.png'
import defaultTabChats from '@/assets/images/maintabIcoChats.png'
import defaultTabChatsSelected from '@/assets/images/maintabIcoChatsSelected.png'
import defaultTabNow from '@/assets/images/maintabIcoNow.png'
import defaultTabNowSelected from '@/assets/images/maintabIcoNowSelected.png'
import defaultTabShopping from '@/assets/images/maintabIcoShopping.png'
import defaultTabShoppingSelected from '@/assets/images/maintabIcoShoppingSelected.png'
import defaultTabMore from '@/assets/images/maintabIcoMore.png'
import defaultTabMoreSelected from '@/assets/images/maintabIcoMoreSelected.png'
import defaultChatBgImage from '@/assets/images/chatroomBgImage.png'
import defaultBubbleReceive01 from '@/assets/images/chatroomBubbleReceive01.png'
import defaultBubbleReceive02 from '@/assets/images/chatroomBubbleReceive02.png'
import defaultBubbleSend01 from '@/assets/images/chatroomBubbleSend01.png'
import defaultBubbleSend02 from '@/assets/images/chatroomBubbleSend02.png'
import defaultPasscodeBgImage from '@/assets/images/passcodeBgImage.png'
import defaultCodeImage01 from '@/assets/images/passcodeImgCode01.png'
import defaultCodeImage02 from '@/assets/images/passcodeImgCode02.png'
import defaultCodeImage03 from '@/assets/images/passcodeImgCode03.png'
import defaultCodeImage04 from '@/assets/images/passcodeImgCode04.png'
import defaultCodeImage01Selected from '@/assets/images/passcodeImgCode01Selected.png'
import defaultCodeImage02Selected from '@/assets/images/passcodeImgCode02Selected.png'
import defaultCodeImage03Selected from '@/assets/images/passcodeImgCode03Selected.png'
import defaultCodeImage04Selected from '@/assets/images/passcodeImgCode04Selected.png'
import defaultKeypadPressed from '@/assets/images/passcodeKeypadPressed.png'

const DEFAULT_COMMON: SimpleThemeConfig['common'] = {
  icon: defaultIcon,
  mainTextColor: '#664242',
  mainBGColor: '#FFDEDE',
  mainBGImage: defaultMainBGImage,
  mainDescriptionColor: '#805959',
  profileImage01: defaultProfileImage01,
  mainHighlightedTextColor: '#4D3030',
  mainDescriptionHighlightedColor: '#664242',
  mainNormalBGColor: '#FFDEDE',
  mainSelectedBGColor: '#FCC5C5',
  featureTextColor: '#E86464',
}

const DEFAULT_FRIENDS: SimpleThemeConfig['friends'] = {
  headerTextColor: '#664242',
  sectionTitleTextColor: '#805959',
  sectionTitleBorderColor: '#F2C9C9',
  addFriendImage: defaultAddFriendImage,
}

const DEFAULT_CHAT_LIST: SimpleThemeConfig['chatList'] = {
  paragraphTextColor: '#805959',
  paragraphHighlightedTextColor: '#664242',
}

const DEFAULT_TAB_BAR: SimpleThemeConfig['tabBar'] = {
  bgColor: '#FFFFFF',
  bgImage: defaultTabBgImage,
  friends: defaultTabFriends,
  friendsSelected: defaultTabFriendsSelected,
  chats: defaultTabChats,
  chatsSelected: defaultTabChatsSelected,
  now: defaultTabNow,
  nowSelected: defaultTabNowSelected,
  shopping: defaultTabShopping,
  shoppingSelected: defaultTabShoppingSelected,
  more: defaultTabMore,
  moreSelected: defaultTabMoreSelected,
}

const DEFAULT_CHAT: SimpleThemeConfig['chat'] = {
  bgImage: defaultChatBgImage,
  bgColor: '#FFDEDE',
}

const DEFAULT_INPUT: SimpleThemeConfig['input'] = {
  bgColor: '#FFFFFF',
  sendBGColor: '#FF7F7F',
  sendFGColor: '#FFFFFF',
  buttonTextColor: '#191919',
  buttonBGColor: '#F5F5F5',
  buttonFGColor: '#E86464',
}

// 기본 말풍선 이미지(80x70) 기준 px 값. 이미지 뒤의 두 값은 늘어나는 지점(가로, 세로), 여백은 위·왼쪽·아래·오른쪽 순서
const DEFAULT_BUBBLE: SimpleThemeConfig['bubble'] = {
  receive01: `${defaultBubbleReceive01} 44px 34px`,
  receive02: `${defaultBubbleReceive02} 44px 34px`,
  send01: `${defaultBubbleSend01} 34px 34px`,
  send02: `${defaultBubbleSend02} 34px 34px`,
  receiveTextColor: '#4D4D4D',
  sendTextColor: '#FFFFFF',
  unreadCountColor: '#FF7F7F',
  receiveEdgeInsets: '20px 34px 14px 22px',
  receiveGroupEdgeInsets: '20px 34px 14px 22px',
  sendEdgeInsets: '20px 22px 14px 34px',
  sendGroupEdgeInsets: '20px 22px 14px 34px',
}

const DEFAULT_PASSCODE: SimpleThemeConfig['passcode'] = {
  bgColor: '#FFDEDE',
  titleTextColor: '#664242',
  bgImage: defaultPasscodeBgImage,
  codeImage01: defaultCodeImage01,
  codeImage02: defaultCodeImage02,
  codeImage03: defaultCodeImage03,
  codeImage04: defaultCodeImage04,
  codeImage01Selected: defaultCodeImage01Selected,
  codeImage02Selected: defaultCodeImage02Selected,
  codeImage03Selected: defaultCodeImage03Selected,
  codeImage04Selected: defaultCodeImage04Selected,
  keypadPressed: defaultKeypadPressed,
  keypadBGColor: '#FFF2F2',
  keypadTextColor: '#664242',
}

const DEFAULT_NOTIFICATION: SimpleThemeConfig['notification'] = {
  bgColor: '#FCC5C5',
  messageTextColor: '#664242',
}

export interface ThemeStore {
  theme: SimpleThemeConfig
  themeName: string

  setThemeName: (name: string) => void

  // 섹션 이름으로 지정한 테마 섹션 하나를 부분 갱신
  setSection: <K extends keyof SimpleThemeConfig>(section: K, style: Partial<SimpleThemeConfig[K]>) => void

  setTabBar: (style: Partial<SimpleThemeConfig['tabBar']>) => void
  setBubble: (style: Partial<SimpleThemeConfig['bubble']>) => void
  setPasscode: (style: Partial<SimpleThemeConfig['passcode']>) => void

  // 서버에서 불러온 테마를 기본값 위에 덮어써서 반영 (이전에 열었던 테마의 값이 남지 않도록)
  applyServerTheme: (name: string, patch: ThemePatch) => void

  // 기본 테마로 초기화 (새 테마 만들기 진입 시)
  reset: () => void
}

const DEFAULT_THEME: SimpleThemeConfig = {
  common: DEFAULT_COMMON,
  friends: DEFAULT_FRIENDS,
  chatList: DEFAULT_CHAT_LIST,
  tabBar: DEFAULT_TAB_BAR,
  chat: DEFAULT_CHAT,
  input: DEFAULT_INPUT,
  bubble: DEFAULT_BUBBLE,
  passcode: DEFAULT_PASSCODE,
  notification: DEFAULT_NOTIFICATION,
}

// 예전 버전이 브라우저(localStorage)에 남긴 편집 상태 정리 (지금은 서버 저장만 사용)
try {
  localStorage.removeItem('theme-store')
  // 지금은 쓰지 않는 업로드 이미지 기록
  localStorage.removeItem('komentum-uploaded-images')
} catch {
  // 저장소를 쓸 수 없는 환경이면 무시
}

// 테마의 한 섹션만 부분 갱신하는 상태 업데이터 생성
const updateSection =
  <K extends keyof SimpleThemeConfig>(section: K, style: Partial<SimpleThemeConfig[K]>) =>
    (state: ThemeStore) => ({
      theme: { ...state.theme, [section]: { ...state.theme[section], ...style } },
    })

// 편집 중인 테마 상태 (브라우저에 저장하지 않음, 서버 저장은 임시저장/다운로드로만)
export const useThemeStore = create<ThemeStore>()(
    (set) => ({
      theme: { ...DEFAULT_THEME },
      themeName: '',

      // 테마 이름 변경
      setThemeName: (name) => set({ themeName: name }),

      // 섹션 이름으로 스타일 부분 갱신
      setSection: (section, style) => set(updateSection(section, style)),

      // 탭바 스타일 부분 갱신
      setTabBar: (style) => set(updateSection('tabBar', style)),

      // 말풍선 스타일 부분 갱신
      setBubble: (style) => set(updateSection('bubble', style)),

      // 잠금화면 스타일 부분 갱신
      setPasscode: (style) => set(updateSection('passcode', style)),

      // 서버에서 불러온 테마를 기본값 위에 덮어써서 반영
      applyServerTheme: (name, patch) =>
        set(() => {
          const theme = structuredClone(DEFAULT_THEME)
          for (const [section, values] of Object.entries(patch)) {
            const target = theme[section as keyof SimpleThemeConfig]
            if (target) Object.assign(target, values)
          }
          return { theme, themeName: name }
        }),

      // 기본 테마로 초기화
      reset: () => set({ theme: structuredClone(DEFAULT_THEME), themeName: '' }),
    }),
)