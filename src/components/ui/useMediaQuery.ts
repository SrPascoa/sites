import { useEffect, useState } from 'react';

/** `true` enquanto a media query corresponder. Atualiza ao rodar ou redimensionar. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

/** Telemóvel: o mesmo limite do `sm` do Tailwind (640px). */
export const useIsPhone = () => useMediaQuery('(max-width: 639.98px)');
