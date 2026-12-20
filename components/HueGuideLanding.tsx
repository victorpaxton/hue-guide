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
  heroLogo: "/icon-512.png",
  accessQr: "/images/qr-ios.png",
};

const GUIDE_URL = "https://hue-guide.netlify.app/";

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
                  <Image source={{ uri: "/icon-192.png" }} style={styles.brandIcon} />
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
                    onPress={() => Linking.openURL(GUIDE_URL)}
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
                  source={{ uri: ASSETS.heroLogo }}
                  accessibilityLabel="Logo HUE GUIDE"
                  resizeMode="contain"
                  style={[styles.heroLogo, isMobile && styles.heroLogoMobile]}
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
    >
      <Text style={styles.showcaseKicker}>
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
            ACCESS
        ===================================================== */}

        <View style={styles.accessSection}>
          <Text style={styles.accessKicker}>BẮT ĐẦU KHÁM PHÁ</Text>
          <Text style={[styles.accessTitle, isMobile && styles.accessTitleMobile]}>
            Trải nghiệm HUE GUIDE
          </Text>
          <Text style={styles.accessDescription}>
            Quét mã QR để truy cập nền tảng hoặc nhấn nút bên dưới.
          </Text>
          <View style={styles.qrFrame}>
            <Image
              source={{ uri: ASSETS.accessQr }}
              accessibilityLabel="Mã QR truy cập HUE GUIDE"
              resizeMode="contain"
              style={styles.qr}
            />
          </View>
          <Pressable
            accessibilityRole="link"
            onPress={() => Linking.openURL(GUIDE_URL)}
            style={({ pressed }) => [styles.openButton, pressed && styles.pressed]}
          >
            <Text style={styles.openButtonText}>MỞ HUE GUIDE</Text>
            <Text style={styles.openButtonArrow}>→</Text>
          </Pressable>
        </View>

        {/* =====================================================
            FOOTER
        ===================================================== */}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>HUE GUIDE</Text>
        </View>
      </ScrollView>
    </>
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

  heroLogo: {
    width: "100%",
    maxWidth: 425,
    aspectRatio: 1,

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

  heroLogoMobile: {
    maxWidth: 320,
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
  // ACCESS
  // =========================================================

  accessSection: {
    backgroundColor: COLORS.cream,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 64,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  accessKicker: {
    color: COLORS.goldDark,
    textAlign: "center",

    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.5,

    marginBottom: 10,
  },

  accessTitle: {
    color: COLORS.brown,

    textAlign: "center",

    fontSize: 42,
    lineHeight: 49,
    fontWeight: "900",
  },

  accessTitleMobile: {
    fontSize: 34,
    lineHeight: 41,
  },

  accessDescription: {
    alignSelf: "center",

    maxWidth: 620,

    color: COLORS.muted,

    textAlign: "center",

    fontSize: 15,
    lineHeight: 24,

    marginTop: 14,
    marginBottom: 24,
  },

  openButton: {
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

  qrFrame: {
    width: 196,
    height: 196,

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