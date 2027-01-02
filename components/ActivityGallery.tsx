import { useEffect, useRef, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { ActivityIcon, ActivitySheet } from "@/components/ActivityTools";
import { s } from "@/constants/strings";
import { colors } from "@/constants/theme";
import { post } from "@/lib/accountApi";
import { activityImages } from "@/lib/mediaReads";
import type { Lang } from "@/types/heritage";

interface ActivityGalleryProps {
  lang: Lang;
  id: string;
  revision: number;
  cover: string;
  extra: number;
  onLoaded: (images: string[]) => void;
}
export function ActivityGallery({ lang, id, revision, cover, extra, onLoaded }: ActivityGalleryProps) {
  const [images, setImages] = useState([cover]);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [full, setFull] = useState(false);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!extra) return;
    let live = true;
    activityImages
      .read(`${id}:${revision}`, async () => (await post("activities", { action: "gallery", id })).json())
      .then((data: { images: string[] }) => {
        if (!live) return;
        const photos = [cover, ...data.images];
        setImages(photos);
        onLoaded(photos);
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
  }, [extra, cover, id, revision, attempt, onLoaded]);
  const slider = (
    <Slider
      lang={lang}
      images={images}
      index={index}
      setIndex={setIndex}
      full={full}
      toggle={() => setFull(!full)}
    />
  );
  return (
    <View>
      {full ? (
        <ActivitySheet full label={s("activityPhotos", lang)} close={() => setFull(false)}>
          {slider}
        </ActivitySheet>
      ) : (
        slider
      )}
      {failed ? (
        <ActivityIcon
          name="refresh"
          label={s("retry", lang)}
          onPress={() => {
            setFailed(false);
            setAttempt(attempt + 1);
          }}
        />
      ) : (
        images.length < extra + 1 && <ActivityIndicator color={colors.primary.indigo} />
      )}
    </View>
  );
}
interface SliderProps {
  lang: Lang;
  images: string[];
  index: number;
  setIndex: (value: number) => void;
  full: boolean;
  toggle: () => void;
}
function Slider({ lang, images, index, setIndex, full, toggle }: SliderProps) {
  const track = useRef<HTMLDivElement>(null);
  const initial = useRef(index);
  useEffect(() => {
    const el = track.current!;
    el.scrollLeft = initial.current * el.clientWidth;
  }, []);
  function move(i: number) {
    const el = track.current!;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }
  const label = s(full ? "activityClose" : "activityExpand", lang);
  return (
    <View>
      <div
        ref={track}
        style={{
          display: "flex",
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none",
        }}
        onScroll={(event) => {
          const el = event.currentTarget;
          if (el.clientWidth)
            setIndex(Math.max(0, Math.min(images.length - 1, Math.round(el.scrollLeft / el.clientWidth))));
        }}
      >
        {images.map((src, i) => (
          <button
            key={i}
            type="button"
            aria-label={label + " " + (i + 1)}
            tabIndex={index === i ? 0 : -1}
            onClick={toggle}
            style={{
              flex: "0 0 100%",
              minWidth: 0,
              scrollSnapAlign: "start",
              padding: 0,
              border: "none",
              background: "transparent",
              cursor: full ? "zoom-out" : "zoom-in",
            }}
          >
            <img
              src={src}
              alt={s("activityPhotos", lang) + " " + (i + 1)}
              style={{
                display: "block",
                width: "100%",
                height: full ? "calc(100dvh - 90px)" : "auto",
                maxHeight: full ? undefined : "60vh",
                objectFit: "contain",
              }}
            />
          </button>
        ))}
      </div>
      <View className="flex-row items-center">
        {images.length > 1 && (
          <>
            <ActivityIcon
              name="chevron-back"
              label={s("activityPrevious", lang)}
              disabled={!index}
              onPress={() => move(index - 1)}
            />
            <Text className="caption">
              {index + 1} / {images.length}
            </Text>
            <ActivityIcon
              name="chevron-forward"
              label={s("activityNext", lang)}
              disabled={index >= images.length - 1}
              onPress={() => move(index + 1)}
            />
          </>
        )}
        <View className="flex-1" />
        <ActivityIcon name={full ? "close" : "expand-outline"} label={label} onPress={toggle} />
      </View>
    </View>
  );
}
