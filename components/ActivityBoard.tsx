import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import { ActivityComposer } from "@/components/ActivityComposer";
import { ActivityGallery } from "@/components/ActivityGallery";
import { ActivityIcon, ActivitySheet } from "@/components/ActivityTools";
import { s } from "@/constants/strings";
import { colors } from "@/constants/theme";
import { post } from "@/lib/accountApi";
import { readCache } from "@/lib/accountCache";
import { activityImages } from "@/lib/mediaReads";
import type { Lang } from "@/types/heritage";

interface ActivityBoardProps {
  lang: Lang;
}
interface Activity {
  id: string;
  author: string;
  owned: boolean;
  revision: number;
  date: string;
  headline: string | null;
  text: string;
  image?: string;
  extra: number;
}
interface Page {
  posts: Activity[];
  more: boolean;
  teacher: boolean;
}

const pages = readCache<Page>(4, 300000);

function title(item: Activity) {
  return item.headline || item.text.split(/\n|(?<=[.!?])\s/)[0];
}
function byline(item: Activity, lang: Lang) {
  const date = new Date(item.date).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  });
  return (item.author || s("activityTeacher", lang)) + "  ·  " + date;
}
export function ActivityBoard({ lang }: ActivityBoardProps) {
  const [page, setPage] = useState<Page>();
  const [editing, setEditing] = useState(false);
  const [article, setArticle] = useState<Activity>();
  const [images, setImages] = useState<string[]>([]);
  const [deleting, setDeleting] = useState(false);
  const [deleteFailed, setDeleteFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState<{ before?: string }>({});
  function load(before?: string) {
    // Explicit refresh and successful writes must bypass cached pages.
    if (!before) {
      pages.clear();
      activityImages.clear();
    }
    setLoading(true);
    setFailed(false);
    setQuery({ before });
  }
  async function remove() {
    if (!article || deleting || !window.confirm(s("activityConfirm", lang))) return;
    setDeleting(true);
    setDeleteFailed(false);
    try {
      await post("activities", { action: "delete", id: article.id, revision: article.revision });
      setArticle(undefined);
      load();
    } catch {
      setDeleteFailed(true);
    } finally {
      setDeleting(false);
    }
  }
  useEffect(() => {
    let live = true;
    const { before } = query;
    pages
      .read(before ?? "first", async () => (await post("activities", { action: "list", before })).json())
      .then((next: Page) => {
        if (live)
          setPage((previous) =>
            before && previous ? { ...next, posts: [...previous.posts, ...next.posts] } : next,
          );
      })
      .catch(() => {
        if (live) setFailed(true);
      })
      .finally(() => {
        if (live) setLoading(false);
      });
    return () => {
      live = false;
    };
  }, [query]);

  return (
    <View>
      <View className="flex-row items-center pb-2" style={styles.rule}>
        <Text className="h3 flex-1">{s("activitiesTitle", lang)}</Text>
        <ActivityIcon
          name="refresh-outline"
          label={s("activitiesRefresh", lang)}
          disabled={loading}
          onPress={() => load()}
        />
        {page?.teacher && (
          <ActivityIcon
            name="create-outline"
            label={s("activityNew", lang)}
            onPress={() => setEditing(true)}
          />
        )}
      </View>
      {editing && (
        <ActivityComposer
          lang={lang}
          original={article && { ...article, images }}
          close={(published) => {
            setEditing(false);
            if (published) {
              setArticle(undefined);
              load();
            }
          }}
        />
      )}
      {page?.posts.map((item, i) => (
        <Pressable
          key={item.id}
          accessibilityRole="button"
          accessibilityLabel={title(item)}
          onPress={() => {
            setImages(item.image ? [item.image] : []);
            setDeleteFailed(false);
            setArticle(item);
          }}
          style={({ pressed }) => [styles.row, pressed && { opacity: 0.7 }]}
        >
          {i === 0 && item.image && (
            <img
              src={item.image}
              alt=""
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "16 / 9",
                objectFit: "cover",
                marginBottom: 14,
              }}
            />
          )}
          <View className="flex-row gap-4">
            <View className="flex-1 gap-2">
              <Text numberOfLines={3} style={i ? styles.secondary : styles.headline}>
                {title(item)}
              </Text>
              {i === 0 && item.headline && (
                <Text numberOfLines={2} className="body-sm text-text-secondary">
                  {item.text}
                </Text>
              )}
              <Text className="caption text-text-secondary">{byline(item, lang)}</Text>
            </View>
            {i > 0 && item.image && (
              <img
                src={item.image}
                loading="lazy"
                alt=""
                style={{
                  width: "31%",
                  aspectRatio: "5 / 4",
                  objectFit: "cover",
                  alignSelf: "flex-start",
                }}
              />
            )}
          </View>
        </Pressable>
      ))}
      <View className="items-center py-5 gap-2">
        {loading ? (
          <ActivityIndicator color={colors.primary.indigo} />
        ) : failed ? (
          <>
            <Text className="body-sm">{s("activitiesError", lang)}</Text>
            <ActivityIcon name="refresh" label={s("retry", lang)} onPress={() => load(query.before)} />
          </>
        ) : !page?.posts.length ? (
          <Text className="body-md text-text-secondary">{s("activitiesEmpty", lang)}</Text>
        ) : (
          page.more && (
            <ActivityIcon
              name="chevron-down"
              label={s("activitiesMore", lang)}
              onPress={() => load(page.posts[page.posts.length - 1].id)}
            />
          )
        )}
      </View>
      {article && !editing && (
        <ActivitySheet
          label={title(article)}
          close={() => {
            if (!deleting) setArticle(undefined);
          }}
        >
          <View className="flex-row items-center py-2" style={styles.rule}>
            <ActivityIcon
              name="arrow-back"
              label={s("activityClose", lang)}
              disabled={deleting}
              onPress={() => setArticle(undefined)}
            />
            <Text className="overline text-indigo flex-1">{s("activitiesTab", lang)}</Text>
            {page?.teacher && article.owned && (
              <>
                <ActivityIcon
                  name="pencil-outline"
                  label={s("activityEdit", lang)}
                  disabled={deleting || images.length !== (article.image ? 1 + article.extra : 0)}
                  onPress={() => setEditing(true)}
                />
                <ActivityIcon
                  name="trash-outline"
                  label={s("activityDelete", lang)}
                  disabled={deleting}
                  onPress={remove}
                />
              </>
            )}
          </View>
          <View className="gap-4 pt-6">
            {deleteFailed && <Text className="body-sm text-error">{s("activityChangeFailed", lang)}</Text>}
            {article.headline && (
              <Text selectable style={styles.headline}>
                {article.headline}
              </Text>
            )}
            <Text className="caption text-text-secondary">{byline(article, lang)}</Text>
            {article.image && (
              <ActivityGallery
                lang={lang}
                id={article.id}
                revision={article.revision}
                cover={article.image}
                extra={article.extra}
                onLoaded={setImages}
              />
            )}
            <Text selectable style={styles.prose}>
              {article.text}
            </Text>
          </View>
        </ActivitySheet>
      )}
    </View>
  );
}
const serif = { fontFamily: 'Georgia, "Times New Roman", serif', color: colors.neutral.textPrimary };
const styles = StyleSheet.create({
  rule: { borderBottomWidth: 2, borderBottomColor: colors.primary.indigo },
  row: { paddingVertical: 19, borderBottomWidth: 1, borderBottomColor: colors.neutral.border },
  headline: { ...serif, fontSize: 30, lineHeight: 39, fontWeight: "bold" },
  secondary: { ...serif, fontSize: 20, lineHeight: 27, fontWeight: "bold" },
  prose: { ...serif, fontSize: 20, lineHeight: 33 },
});
