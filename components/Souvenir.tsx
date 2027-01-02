import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { StyleSheet, Text } from "react-native";

import { s } from "@/constants/strings";
import { passportPhotoUri } from "@/lib/photos";
import { useAppStore } from "@/store/appStore";

interface SouvenirProps {
  file: string;
  large?: boolean;
}

export function Souvenir({ file, large }: SouvenirProps) {
  const lang = useAppStore((state) => state.lang);
  const [uri, setUri] = useState<string>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let current = true;
    let image: string | undefined;
    passportPhotoUri(file)
      .then((value) => {
        image = value;
        if (current) setUri(value);
        else if (value?.startsWith("blob:")) URL.revokeObjectURL(value);
      })
      .catch(() => setFailed(true));
    return () => {
      current = false;
      if (image?.startsWith("blob:")) URL.revokeObjectURL(image);
    };
  }, [file]);
  if (!uri)
    return failed && large ? <Text className="body-sm">{s("photoUnavailable", lang)}</Text> : null;
  return (
    <Image
      source={{ uri }}
      style={StyleSheet.absoluteFill}
      cachePolicy="none"
      contentFit={large ? "contain" : "cover"}
    />
  );
}
