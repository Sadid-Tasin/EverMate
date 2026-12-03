import { createContext, useContext, useEffect } from 'react';
import useLocal from '../hooks/useLocal.js';

const Ctx = createContext(null);
export const useSettings = () => useContext(Ctx);
export const FONT_SIZES = { Small: 16, Medium: 18, Large: 22, 'Extra Large': 26 };

const DEFAULTS = {
  font: 'Medium',
  contrast: false,
  dark: false,
  calm: false,
  bigButtons: false,
  slowVoice: false,
  simpleNav: false,
  activeProfile: 'standard',
};

export function SettingsProvider({ children }) {
  const [s, setS] = useLocal('EverMate.settings', DEFAULTS);

  useEffect(() => {
    const el = document.documentElement;
    el.style.fontSize = (FONT_SIZES[s.font] || 18) + 'px';
    el.dataset.contrast = s.contrast ? 'high' : '';
    el.dataset.theme = s.dark ? 'dark' : '';
    el.dataset.calm = s.calm ? 'on' : '';
    el.dataset.big = s.bigButtons ? 'on' : '';
    el.dataset.simple = s.simpleNav ? 'on' : '';
  }, [s]);

  const update = (patch) => setS({ ...s, ...patch, activeProfile: patch.activeProfile ?? 'custom' });

  const applyProfile = (profileId) => {
    if (profileId === 'comfortable') {
      setS({
        font: 'Extra Large',
        contrast: true,
        dark: false,
        calm: false,
        bigButtons: true,
        slowVoice: true,
        simpleNav: true,
        activeProfile: 'comfortable',
      });
    } else if (profileId === 'night') {
      setS({
        font: 'Large',
        contrast: false,
        dark: true,
        calm: true,
        bigButtons: true,
        slowVoice: true,
        simpleNav: false,
        activeProfile: 'night',
      });
    } else {
      setS({
        ...DEFAULTS,
        activeProfile: 'standard',
      });
    }
  };

  return <Ctx.Provider value={{ s, update, applyProfile }}>{children}</Ctx.Provider>;
}