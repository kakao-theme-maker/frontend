// src/store/customizeStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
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

const DEFAULT_BUBBLE: SimpleThemeConfig['bubble'] = {
  receive01: `${defaultBubbleReceive01} 17px 17px`,
  receive02: `${defaultBubbleReceive02} 17px 17px`,
  send01: `${defaultBubbleSend01} 22px 17px`,
  send02: `${defaultBubbleSend02} 22px 17px`,
  receiveTextColor: '#4D4D4D',
  sendTextColor: '#FFFFFF',
  unreadCountColor: '#FF7F7F',
  receiveEdgeInsets: '10px 17px 7px 11px',
  receiveGroupEdgeInsets: '10px 17px 7px 11px',
  sendEdgeInsets: '10px 11px 7px 17px',
  sendGroupEdgeInsets: '10px 11px 7px 17px',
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

// 저장된(localStorage) 테마에 없는 항목은 기본값으로 채움 (새 항목이 추가되기 전에 저장된 값 대응)
// 새로고침하면 blob: 미리보기 URL(과 아직 저장 전인 File)은 사라지므로, 저장된 값에서 blob URL 항목은 제외
const withoutBlobUrls = <T extends object>(section?: T): Partial<T> => {
  const result: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(section ?? {})) {
    const isBlobUrl = typeof value === 'string' && value.startsWith('blob:')
    if (!isBlobUrl) result[key] = value
  }
  return result as Partial<T>
}

const mergeWithDefaults = (saved?: Partial<SimpleThemeConfig>): SimpleThemeConfig => ({
  common: { ...DEFAULT_THEME.common, ...withoutBlobUrls(saved?.common) },
  friends: { ...DEFAULT_THEME.friends, ...withoutBlobUrls(saved?.friends) },
  chatList: { ...DEFAULT_THEME.chatList, ...withoutBlobUrls(saved?.chatList) },
  tabBar: { ...DEFAULT_THEME.tabBar, ...withoutBlobUrls(saved?.tabBar) },
  chat: { ...DEFAULT_THEME.chat, ...withoutBlobUrls(saved?.chat) },
  input: { ...DEFAULT_THEME.input, ...withoutBlobUrls(saved?.input) },
  bubble: { ...DEFAULT_THEME.bubble, ...withoutBlobUrls(saved?.bubble) },
  passcode: { ...DEFAULT_THEME.passcode, ...withoutBlobUrls(saved?.passcode) },
  notification: { ...DEFAULT_THEME.notification, ...withoutBlobUrls(saved?.notification) },
})

// 테마의 한 섹션만 부분 갱신하는 상태 업데이터 생성
const updateSection =
  <K extends keyof SimpleThemeConfig>(section: K, style: Partial<SimpleThemeConfig[K]>) =>
    (state: ThemeStore) => ({
      theme: { ...state.theme, [section]: { ...state.theme[section], ...style } },
    })

export const useThemeStore = create<ThemeStore>()(
  persist(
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
    }),
    {
      name: 'theme-store',
      merge: (persisted, current) => {
        const saved = persisted as Partial<ThemeStore> | undefined
        return { ...current, ...saved, theme: mergeWithDefaults(saved?.theme) }
      },
    }
  )
)