const storageKey = "preloadErrorReloadedAt";
const reloadIntervalInMs = 60 * 1000;

/**
 * 배포 전에 열어둔 탭이 이미 사라진 JS/CSS 파일을 불러오다 실패하면 새로고침하여 최신 버전을 받습니다.
 * 새로고침 후에도 계속 실패하는 경우 무한 새로고침을 막기 위해 1분에 한 번만 시도합니다.
 */
const registerPreloadErrorHandler = () => {
  window.addEventListener("vite:preloadError", () => {
    try {
      const reloadedAt = Number(sessionStorage.getItem(storageKey));
      if (Date.now() - reloadedAt < reloadIntervalInMs) return;
      sessionStorage.setItem(storageKey, Date.now().toString());
    } catch {
      // sessionStorage를 사용할 수 없으면 무한 새로고침을 막을 수 없으므로 새로고침하지 않습니다.
      return;
    }
    window.location.reload();
  });
};

export default registerPreloadErrorHandler;
