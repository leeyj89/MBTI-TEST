"use client";

interface KakaoShareContent {
  objectType: "feed";
  content: {
    title: string;
    description: string;
    imageUrl: string;
    link: { mobileWebUrl: string; webUrl: string };
  };
  buttons: { title: string; link: { mobileWebUrl: string; webUrl: string } }[];
}

interface KakaoSdk {
  isInitialized: () => boolean;
  init: (key: string) => void;
  Share: { sendDefault: (settings: KakaoShareContent) => void };
}

declare global {
  interface Window {
    Kakao?: KakaoSdk;
  }
}

const KAKAO_SDK_URL = "https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js";

/** 카카오 디벨로퍼스에서 발급받은 JavaScript 키를 .env.local의 NEXT_PUBLIC_KAKAO_JS_KEY로 설정해야 활성화된다. */
export const isKakaoShareEnabled = Boolean(process.env.NEXT_PUBLIC_KAKAO_JS_KEY);

function loadKakaoScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.Kakao) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = KAKAO_SDK_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("카카오 SDK 로드에 실패했습니다."));
    document.head.appendChild(script);
  });
}

export async function shareToKakao(params: {
  title: string;
  description: string;
  imageUrl: string;
  url: string;
}) {
  const jsKey = process.env.NEXT_PUBLIC_KAKAO_JS_KEY;
  if (!jsKey) throw new Error("NEXT_PUBLIC_KAKAO_JS_KEY가 설정되지 않았습니다.");

  await loadKakaoScript();
  if (!window.Kakao) throw new Error("카카오 SDK를 불러오지 못했습니다.");
  if (!window.Kakao.isInitialized()) {
    window.Kakao.init(jsKey);
  }

  window.Kakao.Share.sendDefault({
    objectType: "feed",
    content: {
      title: params.title,
      description: params.description,
      imageUrl: params.imageUrl,
      link: { mobileWebUrl: params.url, webUrl: params.url },
    },
    buttons: [
      { title: "나도 검사하기", link: { mobileWebUrl: params.url, webUrl: params.url } },
    ],
  });
}
