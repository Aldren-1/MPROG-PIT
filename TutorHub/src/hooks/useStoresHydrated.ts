import { useEffect, useState } from 'react';

import { useFilterStore } from '@/store/useFilterStore';
import { useProfileStore } from '@/store/useProfileStore';

function areStoresHydrated(): boolean {
  return useFilterStore.persist.hasHydrated() && useProfileStore.persist.hasHydrated();
}

export function useStoresHydrated(): boolean {
  const [isHydrated, setIsHydrated] = useState(areStoresHydrated);

  useEffect(() => {
    const syncHydration = () => setIsHydrated(areStoresHydrated());
    const stopFilterListener = useFilterStore.persist.onFinishHydration(syncHydration);
    const stopProfileListener = useProfileStore.persist.onFinishHydration(syncHydration);

    syncHydration();

    return () => {
      stopFilterListener();
      stopProfileListener();
    };
  }, []);

  return isHydrated;
}