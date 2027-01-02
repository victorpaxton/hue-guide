import { useIsFocused } from "expo-router";
import { useEffect, useState } from "react";

import { request } from "@/lib/accountApi";
import { readCache } from "@/lib/accountCache";
import { useAppStore } from "@/store/appStore";
import type { Gallery } from "@/types/community";

const galleryRequests = readCache<Gallery>(8, 0);

export function useGallery(story?: string) {
  const focused = useIsFocused();
  const earned = useAppStore((state) => story && state.stamps[story]?.earnedAt);
  const photoState = useAppStore((state) => story && state.stamps[story]?.sharing);
  const [data, setData] = useState<Gallery>();
  const [failed, setFailed] = useState(false);
  const [reload, setReload] = useState(0);
  useEffect(() => {
    if (!focused || !story) return;
    let live = true;
    setFailed(false);
    setData(undefined);
    galleryRequests
      .read(story, () => request<Gallery>({ action: "gallery", story }))
      .then((result) => {
        if (live) setData(result);
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
  }, [story, reload, focused, earned, photoState]);
  return { data, failed, retry: () => setReload((value) => value + 1) };
}
