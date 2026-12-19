import { StatusBar } from "expo-status-bar";
import {
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

const COLORS = {
  background: "#FBF7EC",
  cream: "#F4E7C8",
  red: "#9D342D",
  redDark: "#762620",
  teal: "#176B68",
  tealDark: "#0E4D4B",
  brown: "#4A382C",
  muted: "#766A60",
  gold: "#D5A23A",
  goldDark: "#A9781F",
  white: "#FFFFFF",
  border: "#E6DCC9",
};

const ASSETS = {
  ngoMon: "/images/ngo-mon.png",
  androidQr: "/images/qr-android.png",
  iosQr: "/images/qr-ios.png",
};

// ============================================
// CHANGE THESE TO YOUR REAL LINKS
// ============================================

const LINKS = {
  android: "https://expo.dev/accounts/thang.huynhcsk20/projects/cultural/builds/5d383d78-5b39-4c01-9e89-c0ef5c218828",
  ios: "https://hue-guide.netlify.app/",
};

const APP_SCREENS = [
  {
    image: "/images/app-screen-1.png",
    title: "Điểm đến",
    description: "Khám phá Huế",
  },
  {
    image: "/images/app-screen-2.png",
    title: "Lộ trình",
    description: "Hành trình qua di sản",
  },
  {
    image: "/images/app-screen-3.png",
    title: "Di sản",
    description: "Nghe và khám phá",
  },
  {
    image: "/images/app-screen-4.png",
    title: "Kiểm tra",
    description: "Thử thách kiến thức",
  },
  {
    image: "/images/app-screen-5.png",
    title: "Thảo luận",
    description: "Cùng bạn bè trao đổi",
  },
];

export default function HueGuideLanding() {
const { width } = useWindowDimensions();

const isMobile = width < 600;
const isTablet = width >= 600 && width < 1000;

const mobilePhoneWidth = Math.min(width - 48, 320);
const mobilePhoneHeight = mobilePhoneWidth * 2.05;

  return (
    <>
      <StatusBar style="dark" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.page}
      >
        {/* =====================================================
            HERO
        ===================================================== */}

        <section>
          <View style={styles.hero}>
            <View style={styles.sun} />
            <View style={styles.decorLeft} />
            <View style={styles.decorRight} />

            <View
              style={[
                styles.heroContainer,
                isMobile && styles.heroContainerMobile,
              ]}
            >
              {/* LEFT */}
              <View
                style={[
                  styles.heroContent,
                  isMobile && styles.heroContentMobile,
                ]}
              >
                <View style={styles.brand}>
                  <Text style={styles.brandText}>HUE GUIDE</Text>
                </View>

                <View style={styles.eyebrow}>
                  <View style={styles.eyebrowLine} />

                  <Text style={styles.eyebrowText}>
                    DI SẢN SỐ · HỌC TẬP · TRẢI NGHIỆM
                  </Text>
                </View>

                <Text
                  style={[
                    styles.heroTitle,
                    isMobile && styles.heroTitleMobile,
                  ]}
                >
                  HỌC HUẾ.{"\n"}
                  <Text style={styles.heroTitleRed}>
                    KHÁM PHÁ HUẾ.
                  </Text>
                  {"\n"}
                  TRẢI NGHIỆM HUẾ.
                </Text>

                <Text style={styles.heroDescription}>
                  Nền tảng hỗ trợ học tập và trải nghiệm di sản số dành
                  cho học sinh THCS — giúp mỗi chuyến đi qua Huế trở
                  thành một hành trình khám phá đáng nhớ.
                </Text>

                <View style={styles.buttons}>
                  <Pressable
                    onPress={() => Linking.openURL(LINKS.ios)}
                    style={({ pressed }) => [
                      styles.primaryButton,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.primaryButtonText}>
                      KHÁM PHÁ NGAY
                    </Text>

                    <Text style={styles.arrow}>→</Text>
                  </Pressable>
                </View>

                <Text style={styles.credit}>
                  Sản phẩm của nhóm nghiên cứu · Trường THCS Chu Văn An
                </Text>
              </View>

              {/* RIGHT */}
              <View
                style={[
                  styles.heroVisual,
                  isMobile && styles.heroVisualMobile,
                ]}
              >
                <View style={styles.imageHalo} />

                <Image
                  source={{ uri: ASSETS.ngoMon }}
                  resizeMode="cover"
                  style={[
                    styles.ngoMon,
                    isMobile && styles.ngoMonMobile,
                  ]}
                />
              </View>
            </View>
          </View>
        </section>

{/* =====================================================
    APP SHOWCASE
===================================================== */}

<View
  style={[
    styles.showcaseSection,
    isMobile && styles.showcaseSectionMobile,
  ]}
>
  <View style={styles.showcaseContainer}>

<View
  style={[
    styles.showcaseHeading,
    isMobile && styles.showcaseHeadingMobile,
  ]}
>      <Text style={styles.showcaseKicker}>
        KHÁM PHÁ HUẾ
      </Text>

      <Text style={[styles.showcaseTitle, isMobile && styles.showcaseTitleMobile]}>
        Trực quan hơn · Thú vị hơn · Gần gũi hơn
      </Text>

      <Text style={styles.showcaseDescription}>
        HUE GUIDE giúp học sinh khám phá di sản Huế
        thông qua bản đồ, câu chuyện và những trải nghiệm
        tương tác.
      </Text>
    </View>

<View style={styles.phoneShowcase}>
  {isMobile ? (
    <ScrollView
      horizontal
      style={styles.phoneHorizontalScroll}
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      snapToInterval={mobilePhoneWidth + 20}
      contentContainerStyle={[
        styles.phoneScrollContent,
        {
          paddingHorizontal: Math.max(
            24,
            (width - mobilePhoneWidth) / 2
          ),
        },
      ]}
    >
      {APP_SCREENS.map((screen) => (
        <View
          key={screen.title}
          style={[
            styles.phoneWrapper,
            {
              width: mobilePhoneWidth,
            },
          ]}
        >
          <View
            style={[
              styles.phone,
              {
                width: mobilePhoneWidth,
                height: mobilePhoneHeight,
              },
            ]}
          >
            <Image
              source={{ uri: screen.image }}
              style={styles.phoneScreen}
              resizeMode="cover"
            />
          </View>

          <Text style={styles.phoneTitle}>
            {screen.title}
          </Text>

          <Text style={styles.phoneDescription}>
            {screen.description}
          </Text>
        </View>
      ))}
    </ScrollView>
  ) : (
    <View
      style={[
        styles.phoneGrid,
        isTablet && styles.phoneGridTablet,
      ]}
    >
      {APP_SCREENS.map((screen, index) => (
        <View
          key={screen.title}
          style={[
            styles.phoneWrapper,
            isTablet && styles.phoneWrapperTablet,
          ]}
        >
          <View style={styles.phone}>
            <Image
              source={{ uri: screen.image }}
              style={styles.phoneScreen}
              resizeMode="cover"
            />
          </View>

          <Text style={styles.phoneTitle}>
            {screen.title}
          </Text>

          <Text style={styles.phoneDescription}>
            {screen.description}
          </Text>
        </View>
      ))}
    </View>
  )}
</View>
  </View>
</View>

        {/* =====================================================
            DOWNLOAD
        ===================================================== */}

        <View style={styles.downloadSection}>
          <View style={styles.downloadContainer}>
            <Text style={styles.downloadKicker}>
              BẮT ĐẦU KHÁM PHÁ
            </Text>

            <Text
              style={[
                styles.downloadTitle,
                isMobile && styles.downloadTitleMobile,
              ]}
            >
              Trải nghiệm HUE GUIDE
            </Text>

            <Text style={styles.downloadDescription}>
              Chọn cách bạn muốn trải nghiệm HUE GUIDE.
              Quét mã QR hoặc mở trực tiếp đường dẫn.
            </Text>

            <View
              style={[
                styles.downloadGrid,
                isMobile && styles.downloadGridMobile,
              ]}
            >
              {/* ANDROID */}

              <DownloadCard
                badge="ANDROID"
                title="Dành cho Android"
                description="Tải và cài đặt ứng dụng HUE GUIDE trên thiết bị Android."
                qr={ASSETS.androidQr}
                link={LINKS.android}
              />

              {/* IOS / WEB */}

              <DownloadCard
                badge="IPHONE / WEB"
                title="Dành cho iPhone"
                description="Truy cập HUE GUIDE trên iPhone hoặc bất kỳ trình duyệt nào."
                qr={ASSETS.iosQr}
                link={LINKS.ios}
              />
            </View>
          </View>
        </View>

        {/* =====================================================
            FOOTER
        ===================================================== */}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>HUE GUIDE</Text>

          <Text style={styles.footerText}>
            Sản phẩm của nhóm nghiên cứu · Trường THCS Chu Văn An
          </Text>
        </View>
      </ScrollView>
    </>
  );
}

function DownloadCard({
  badge,
  title,
  description,
  qr,
  link,
}: {
  badge: string;
  title: string;
  description: string;
  qr: string;
  link: string;
}) {
  return (
    <View style={styles.downloadCard}>
      <View style={styles.downloadInfo}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>

        <Text style={styles.cardTitle}>{title}</Text>

        <Text style={styles.cardDescription}>
          {description}
        </Text>

        <Pressable
          onPress={() => Linking.openURL(link)}
          style={({ pressed }) => [
            styles.openButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.openButtonText}>MỞ LINK</Text>

          <Text style={styles.openButtonArrow}>→</Text>
        </Pressable>
      </View>

      <View style={styles.qrContainer}>
        <View style={styles.qrFrame}>
          <Image
            source={{ uri: qr }}
            resizeMode="contain"
            style={styles.qr}
          />
        </View>

        <Text style={styles.scanText}>
          QUÉT ĐỂ TRUY CẬP
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: COLORS.background,
  },

  // =========================================================
  // HERO
  // =========================================================

  hero: {
    minHeight: 680,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
  },

  heroContainer: {
    width: "100%",
    maxWidth: 1180,
    alignSelf: "center",
    paddingHorizontal: 28,
    paddingVertical: 70,

    flexDirection: "row",
    alignItems: "center",
    gap: 55,
  },

  heroContainerMobile: {
    flexDirection: "column",
    alignItems: "stretch",
    paddingHorizontal: 20,
    paddingVertical: 55,
    gap: 40,
  },

  heroContent: {
    flex: 1,
    zIndex: 2,
  },

  heroContentMobile: {
    width: "100%",
  },

  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 34,
  },

  brandIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.red,
    justifyContent: "center",
    alignItems: "center",
  },

  brandIconText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "800",
  },

  brandText: {
    color: COLORS.redDark,
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  eyebrow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
  },

  eyebrowLine: {
    width: 34,
    height: 2,
    backgroundColor: COLORS.gold,
  },

  eyebrowText: {
    color: COLORS.goldDark,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.1,
  },

  heroTitle: {
    color: COLORS.brown,
    fontSize: 50,
    lineHeight: 55,
    fontWeight: "900",
    letterSpacing: -1.2,
  },

  heroTitleMobile: {
    fontSize: 38,
    lineHeight: 43,
  },

  heroTitleRed: {
    color: COLORS.red,
  },

  heroDescription: {
    maxWidth: 550,
    marginTop: 23,
    color: COLORS.muted,
    fontSize: 15,
    lineHeight: 25,
  },

  buttons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 28,
  },

  primaryButton: {
    height: 48,
    paddingHorizontal: 20,
    borderRadius: 13,
    backgroundColor: COLORS.teal,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  arrow: {
    color: COLORS.white,
    fontSize: 18,
  },

  secondaryButton: {
    height: 48,
    paddingHorizontal: 18,
    borderRadius: 13,

    backgroundColor: "rgba(255,255,255,0.6)",

    borderWidth: 1,
    borderColor: COLORS.border,

    alignItems: "center",
    justifyContent: "center",
  },

  secondaryButtonText: {
    color: COLORS.tealDark,
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },

  credit: {
    marginTop: 20,
    color: COLORS.muted,
    fontSize: 11,
  },

  // =========================================================
  // HERO IMAGE
  // =========================================================

  heroVisual: {
    flex: 1,
    minHeight: 470,

    justifyContent: "center",
    alignItems: "center",

    position: "relative",
  },

  heroVisualMobile: {
    minHeight: 330,
  },

  imageHalo: {
    position: "absolute",

    width: 480,
    height: 480,
    borderRadius: 240,

    backgroundColor: COLORS.cream,
    opacity: 0.7,
  },

  ngoMon: {
    width: 570,
    height: 425,

    maxWidth: "100%",

    borderRadius: 25,
    borderWidth: 6,
    borderColor: COLORS.white,

    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 8,
  },

  ngoMonMobile: {
    width: "100%",
    height: 320,
  },

  imageLabel: {
    position: "absolute",
    bottom: 18,
    left: 20,

    paddingHorizontal: 14,
    paddingVertical: 9,

    borderRadius: 13,

    backgroundColor: "rgba(255,253,247,0.96)",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  imageLabelSmall: {
    color: COLORS.goldDark,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 1,
  },

  imageLabelTitle: {
    color: COLORS.brown,
    fontSize: 17,
    fontWeight: "900",
    marginTop: 2,
  },

  sun: {
    position: "absolute",
    right: "9%",
    top: 42,

    width: 125,
    height: 125,
    borderRadius: 63,

    backgroundColor: COLORS.gold,
    opacity: 0.1,
  },

  decorLeft: {
    position: "absolute",
    left: 0,
    top: 145,

    width: 120,
    height: 23,

    borderRadius: 20,

    backgroundColor: COLORS.gold,
    opacity: 0.08,
  },

  decorRight: {
    position: "absolute",
    right: 20,
    bottom: 62,

    width: 175,
    height: 23,

    borderRadius: 20,

    backgroundColor: COLORS.gold,
    opacity: 0.08,
  },

  // =========================================================
  // DOWNLOAD
  // =========================================================

  downloadSection: {
    backgroundColor: "#F5E9D1",

    paddingVertical: 90,

    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  downloadContainer: {
    width: "100%",
    maxWidth: 1180,

    alignSelf: "center",

    paddingHorizontal: 28,
  },

  downloadKicker: {
    color: COLORS.goldDark,
    textAlign: "center",

    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,

    marginBottom: 10,
  },

  downloadTitle: {
    color: COLORS.brown,

    textAlign: "center",

    fontSize: 42,
    lineHeight: 49,
    fontWeight: "900",
  },

  downloadTitleMobile: {
    fontSize: 34,
    lineHeight: 41,
  },

  downloadDescription: {
    alignSelf: "center",

    maxWidth: 620,

    color: COLORS.muted,

    textAlign: "center",

    fontSize: 15,
    lineHeight: 24,

    marginTop: 14,
    marginBottom: 42,
  },

  downloadGrid: {
    flexDirection: "row",
    gap: 20,
  },

  downloadGridMobile: {
    flexDirection: "column",
  },

  downloadCard: {
    flex: 1,

    minHeight: 290,

    padding: 28,

    borderRadius: 24,

    backgroundColor: COLORS.background,

    borderWidth: 1,
    borderColor: COLORS.border,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    gap: 25,
  },

  downloadInfo: {
    flex: 1,
  },

  badge: {
    alignSelf: "flex-start",

    paddingHorizontal: 10,
    paddingVertical: 6,

    borderRadius: 8,

    backgroundColor: "#D9ECE9",
  },

  badgeText: {
    color: COLORS.tealDark,

    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 1,
  },

  cardTitle: {
    color: COLORS.brown,

    fontSize: 25,
    lineHeight: 31,
    fontWeight: "900",

    marginTop: 15,
  },

  cardDescription: {
    maxWidth: 300,

    color: COLORS.muted,

    fontSize: 13,
    lineHeight: 21,

    marginTop: 10,
  },

  openButton: {
    alignSelf: "flex-start",

    height: 43,

    paddingHorizontal: 16,

    borderRadius: 11,

    backgroundColor: COLORS.teal,

    flexDirection: "row",
    alignItems: "center",

    gap: 12,

    marginTop: 22,
  },

  openButtonText: {
    color: COLORS.white,

    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  openButtonArrow: {
    color: COLORS.white,
    fontSize: 17,
  },

  qrContainer: {
    alignItems: "center",
  },

  qrFrame: {
    width: 142,
    height: 142,

    padding: 8,

    backgroundColor: COLORS.white,

    borderRadius: 14,

    borderWidth: 1,
    borderColor: COLORS.border,
  },

  qr: {
    width: "100%",
    height: "100%",
  },

  scanText: {
    color: COLORS.goldDark,

    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.8,

    marginTop: 9,
  },

  // =========================================================
  // FOOTER
  // =========================================================

  footer: {
    backgroundColor: COLORS.redDark,

    alignItems: "center",

    paddingVertical: 28,
    paddingHorizontal: 20,
  },

  footerTitle: {
    color: COLORS.white,

    fontSize: 20,
    fontWeight: "900",
    letterSpacing: 1.5,
  },

  footerText: {
    color: "rgba(255,255,255,0.65)",

    fontSize: 11,

    marginTop: 7,

    textAlign: "center",
  },

  showcaseSection: {
  backgroundColor: COLORS.background,
  paddingVertical: 85,
  overflow: "hidden",
},

showcaseSectionMobile: {
  paddingVertical: 55,
},

showcaseContainer: {
  width: "100%",
  maxWidth: 1300,
  alignSelf: "center",
  paddingHorizontal: 20,
},

showcaseHeading: {
  alignItems: "center",
  maxWidth: 700,
  alignSelf: "center",
  marginBottom: 55,
},

showcaseKicker: {
  color: COLORS.red,
  fontSize: 12,
  fontWeight: "900",
  letterSpacing: 1.5,
  marginBottom: 10,
},

showcaseTitle: {
  color: COLORS.brown,
  fontSize: 32,
  lineHeight: 39,
  fontWeight: "900",
  textAlign: "center",
},

showcaseTitleMobile: {
  fontSize: 26,
  lineHeight: 33,
},

showcaseHeadingMobile: {
  marginBottom: 35,
},

showcaseDescription: {
  color: COLORS.muted,
  fontSize: 15,
  lineHeight: 24,
  textAlign: "center",
  marginTop: 14,
  maxWidth: 600,
  paddingHorizontal: 10,
},
phoneShowcase: {
  width: "100%",
  alignItems: "center",
  minWidth: 0,
},

phoneHorizontalScroll: {
  width: "100%",
  flexGrow: 0,
  flexShrink: 1,
},

phoneGrid: {
  width: "100%",
  maxWidth: 1300,
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  alignItems: "flex-start",
  columnGap: 28,
  rowGap: 45,
},

phoneGridTablet: {
  maxWidth: 720,
  columnGap: 30,
  rowGap: 40,
},

phoneScrollContent: {
  flexDirection: "row",
  gap: 20,
  paddingBottom: 15,
},

phoneWrapper: {
  width: 220,
  alignItems: "center",
  flexShrink: 0,
},

phoneWrapperTablet: {
  width: 300,
},

phone: {
  width: 220,
  height: 470,
  backgroundColor: "#171717",
  borderRadius: 32,
  padding: 7,
  borderWidth: 2,
  borderColor: "#303030",

  shadowColor: "#000",
  shadowOpacity: 0.22,
  shadowRadius: 20,
  shadowOffset: {
    width: 0,
    height: 12,
  },

  elevation: 8,
},

phoneScreen: {
  width: "100%",
  height: "100%",
  borderRadius: 26,
},

phoneTitle: {
  color: COLORS.red,
  fontSize: 16,
  fontWeight: "900",
  marginTop: 18,
  textAlign: "center",
},

phoneDescription: {
  color: COLORS.tealDark,
  fontSize: 13,
  lineHeight: 19,
  marginTop: 4,
  textAlign: "center",
},
});