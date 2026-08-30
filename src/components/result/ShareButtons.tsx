"use client";

import { toPng } from "html-to-image";
import { useState, type RefObject } from "react";
import { isKakaoShareEnabled, shareToKakao } from "@/lib/kakao";

const SAVE_IMAGE_TIMEOUT_MS = 8000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout")), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

interface ShareButtonsProps {
  targetRef: RefObject<HTMLElement | null>;
  fileName: string;
  shareTitle: string;
  shareText: string;
  ogImageUrl: string;
}

const buttonBase =
  "min-h-[2.75rem] rounded-md border border-border px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50";

export function ShareButtons({
  targetRef,
  fileName,
  shareTitle,
  shareText,
  ogImageUrl,
}: ShareButtonsProps) {
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSaveImage() {
    if (!targetRef.current) return;
    setSaving(true);
    try {
      const dataUrl = await withTimeout(
        toPng(targetRef.current, {
          pixelRatio: 2,
          backgroundColor: "#ffffff",
          skipFonts: true,
        }),
        SAVE_IMAGE_TIMEOUT_MS
      );
      const link = document.createElement("a");
      link.download = `${fileName}.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      alert("이미지 저장에 실패했어요. 화면을 직접 캡처해서 저장해 주세요.");
    } finally {
      setSaving(false);
    }
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("링크 복사에 실패했어요.");
    }
  }

  async function handleWebShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: window.location.href });
      } catch {
        // 사용자가 공유를 취소한 경우는 별도 처리하지 않는다.
      }
      return;
    }
    await handleCopyLink();
  }

  function handleShareX() {
    const intent = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      shareText
    )}&url=${encodeURIComponent(window.location.href)}`;
    window.open(intent, "_blank", "noopener,noreferrer");
  }

  async function handleShareKakao() {
    try {
      await shareToKakao({
        title: shareTitle,
        description: shareText,
        imageUrl: ogImageUrl,
        url: window.location.href,
      });
    } catch {
      alert("카카오톡 공유를 사용할 수 없어요. 링크 복사를 이용해 주세요.");
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3">
        <button type="button" onClick={handleSaveImage} disabled={saving} className={buttonBase}>
          {saving ? "저장 중…" : "이미지로 저장"}
        </button>
        <button type="button" onClick={handleWebShare} className={buttonBase}>
          공유하기
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {isKakaoShareEnabled ? (
          <button type="button" onClick={handleShareKakao} className={buttonBase}>
            카카오톡 공유
          </button>
        ) : (
          <button type="button" onClick={handleShareX} className={buttonBase}>
            X(트위터) 공유
          </button>
        )}
        <button type="button" onClick={handleCopyLink} className={buttonBase}>
          {copied ? "복사됨!" : "링크 복사"}
        </button>
      </div>
    </div>
  );
}
