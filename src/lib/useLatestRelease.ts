import { useCallback, useEffect, useState } from 'react';
import { fetchLatestRelease, type ReleaseState } from './releases';

/** Lấy dữ liệu release ở phía client khi trang mở. Không tự tải APK. */
export function useLatestRelease() {
  const [state, setState] = useState<ReleaseState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchLatestRelease(controller.signal)
      .then((next) => setState(next))
      .catch(() => {
        if (controller.signal.aborted) return;
        setState({ status: 'error', message: 'Không lấy được thông tin phiên bản. Thử lại sau.' });
      });
    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => {
    setState({ status: 'loading' });
    setAttempt((n) => n + 1);
  }, []);

  return { state, retry };
}
