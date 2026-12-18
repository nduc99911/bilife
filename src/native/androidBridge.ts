import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

export type HapticCue = 'tap' | 'age' | 'success' | 'danger';

export function isNativeMobileApp(): boolean {
  try {
    return typeof window !== 'undefined' && Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function initNativeAndroidShell(): Promise<void> {
  if (!isNativeMobileApp()) return;

  try {
    document.documentElement.classList.add('platform-native-apk');
  } catch {
    // Ignore SSR/test env
  }

  try {
    await StatusBar.setOverlaysWebView({ overlay: false });
    await StatusBar.setStyle({ style: Style.Dark });
    await StatusBar.setBackgroundColor({ color: '#C81924' });
  } catch {
    // StatusBar plugin unavailable on this runtime
  }

  try {
    await SplashScreen.hide({ fadeOutDuration: 220 });
  } catch {
    // SplashScreen plugin unavailable
  }
}

export async function syncNativeStatusBar(theme: 'light' | 'dark'): Promise<void> {
  if (!isNativeMobileApp()) return;
  try {
    await StatusBar.setOverlaysWebView({ overlay: false });
    await StatusBar.setStyle({ style: Style.Dark });
    await StatusBar.setBackgroundColor({
      color: theme === 'dark' ? '#991B1B' : '#C81924',
    });
  } catch {
    // Ignore on unsupported runtime
  }
}

export function triggerNativeHaptic(cue: HapticCue): void {
  if (!isNativeMobileApp()) return;
  try {
    if (cue === 'tap') {
      void Haptics.impact({ style: ImpactStyle.Light });
    } else if (cue === 'age') {
      void Haptics.impact({ style: ImpactStyle.Medium });
    } else if (cue === 'success') {
      void Haptics.notification({ type: NotificationType.Success });
    } else {
      void Haptics.notification({ type: NotificationType.Error });
    }
  } catch {
    // Ignore haptic errors on devices without vibrator
  }
}

export function registerAndroidBackButton(
  tryCloseOverlay: () => boolean,
  onFirstExitAttempt: () => void,
): () => void {
  if (!isNativeMobileApp()) return () => {};

  let lastHomeBackMs = 0;
  let disposed = false;
  let removeHandle: { remove: () => Promise<void> } | null = null;

  void CapApp.addListener('backButton', () => {
    if (tryCloseOverlay()) {
      return;
    }

    const now = Date.now();
    if (now - lastHomeBackMs < 2000) {
      void CapApp.exitApp();
      return;
    }

    lastHomeBackMs = now;
    onFirstExitAttempt();
  })
    .then((handle) => {
      if (disposed) {
        void handle.remove();
      } else {
        removeHandle = handle;
      }
    })
    .catch(() => {
      // Ignore if native listener cannot register
    });

  return () => {
    disposed = true;
    if (removeHandle) {
      void removeHandle.remove();
      removeHandle = null;
    }
  };
}
