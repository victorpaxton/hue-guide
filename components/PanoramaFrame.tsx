interface PanoramaFrameProps {
  title: string;
  url: string;
}

// Only mounted on web. No WebView dependency or external app handoff.
export function PanoramaFrame({ title, url }: PanoramaFrameProps) {
  if (process.env.EXPO_OS !== "web") return null;
  return (
    <iframe
      src={url}
      title={title}
      allowFullScreen
      allow="fullscreen; accelerometer; gyroscope"
      referrerPolicy="strict-origin-when-cross-origin"
      style={{ display: "block", width: "100%", height: "100%", border: 0 }}
    />
  );
}
