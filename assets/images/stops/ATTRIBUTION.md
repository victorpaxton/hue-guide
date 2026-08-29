# Photo attribution

Stand-in photographs from Wikimedia Commons, bundled while the route is not yet
photographed on site. Every one is freely licensed; the licence is listed below
and must be honoured if the app ships with these images.

**Replace these before release.** They are here so the app can be designed and
reviewed against real imagery, not because they are the right pictures — several
predate the 2024 restorations the content describes.

| File | Subject | Licence |
| --- | --- | --- |
| `dai-noi-hue.jpg` | Imperial City from the air | CC BY 4.0 |
| `ngo-mon.jpg` | Ngọ Môn (Meridian Gate) | CC BY 4.0 |
| `cau-trung-dao.jpg` | Trung Đạo bridge on the sacred axis | CC BY-SA 2.0 |
| `dien-thai-hoa.jpg` | Điện Thái Hoà | CC BY-SA 4.0 |
| `dai-cung-mon.jpg` | Đại Cung Môn | CC BY-SA 4.0 |
| `dien-kien-trung.jpg` | Điện Kiến Trung | CC BY 4.0 |
| `the-mieu.jpg` | Thế Miếu | Public domain |
| `hien-lam-cac-cuu-dinh.jpg` | Cửu Đỉnh (Nine Dynastic Urns) | CC BY-SA 2.0 |
| `cung-dien-tho.jpg` | Cung Diên Thọ | Public domain |

CC BY and CC BY-SA require crediting the author. Full author names and source
pages are on Wikimedia Commons under each file name — collect them into a
credits screen before shipping, or replace the images with your own.

## Đường Lê Lợi, Huế

These five are genuine photographs of the places they are attached to, taken
from Wikimedia Commons. **Every one requires credit, and two are
share-alike.**

| File | Subject | Licence | Author | Commons file |
| --- | --- | --- | --- | --- |
| `routes/le-loi-hue.jpg` | Cầu Trường Tiền, panorama | CC BY 4.0 | Supanut Arunoprayote | `Truong Tien bridge (I).jpg` |
| `le-loi-hue/cau-truong-tien.jpg` | Cầu Trường Tiền | CC BY 4.0 | Chainwit. | `2024-07 Cầu Trường Tiền - Truong Tien Bridge - Huế - img 04.jpg` |
| `le-loi-hue/saigon-morin.jpg` | Khách sạn Saigon Morin | CC BY 4.0 | Chainwit. | `Hotel Saigon Morin, Hue (2024) 01.jpg` |
| `le-loi-hue/hai-ba-trung.jpg` | Trường THPT Hai Bà Trưng | **CC BY-SA 3.0** | Lưu Ly | `Truong Hai Ba Trung- Hue.JPG` |
| `le-loi-hue/bia-quoc-hoc.jpg` | Đài Tưởng niệm Chiến Sĩ Trận Vong | **CC BY-SA 4.0** | Christophe95 | `Đài Tưởng niệm Chiến Sĩ Trận Vong.jpg` |
| `le-loi-hue/quoc-hoc.jpg` | Trường Quốc Học, cổng chính | CC BY 4.0 | Chainwit. | `Quốc Học – Huế High School for the Gifted (entrance) (2024) - img 01.jpg` |

The two share-alike files carry an obligation the CC BY ones do not: a
derivative of them has to be released under the same licence. Cropping and
resizing for a preview is a derivative. If that is awkward for release, replace
those two rather than quietly ignoring it — they are the Hai Bà Trưng and Bia
Quốc Học previews.

## Lăng Tự Đức và Lăng Minh Mạng — partial sets

Only stops whose Commons photograph names the feature in its own title were
used. The rest ship without a picture and fall back to the plain indigo frame,
because a photograph of a different building captioned as this stop would be
exactly the kind of quiet falsehood the content rules exist to prevent.

Still missing for want of a named photograph: Chí Khiêm Đường, Bửu Thành and
Lăng Khiêm Thọ at Lăng Tự Đức, and Đồi Hà Khê at Chùa Thiên Mụ. Lăng Minh
Mạng is now complete. Minh Khiêm Đường, Bi Đình, Đại Hồng Môn, cầu Thông Minh
Chính Trực and Tháp Phước Duyên were filled from Commons and are listed in the
full-resolution table below rather than repeated here.

| File | Subject | Licence | Author | Commons file |
| --- | --- | --- | --- | --- |
| `lang-tu-duc/xung-khiem-ta.jpg` | Xung Khiêm Tạ | CC BY 3.0 | ChieuTimViet | `Nhà thủy tạ lăng vua Tự Đức - panoramio.jpg` |
| `lang-tu-duc/khiem-cung-mon.jpg` | Khiêm Cung Môn | CC BY-SA 3.0 | LÊ TẤN LỘC | `Khiêm Cung Môn (Lăng Tự Đức).JPG` |
| `lang-minh-mang/bi-dinh.jpg` | Bi Đình | CC BY 4.0 | Chainwit. | `Lăng Minh Mạng - Bi đình (stele hall) (2024) - img 01.jpg` |
| `lang-minh-mang/hien-duc-mon.jpg` | Hiển Đức Môn | CC BY 4.0 | Chainwit. | `Lăng Minh Mạng - Hiển Đức môn (2024) - img 04.jpg` |
| `lang-minh-mang/minh-lau.jpg` | Minh Lâu | CC BY 4.0 | Chainwit. | `Lăng Minh Mạng - Minh Lâu (2024) - img 01.jpg` |
| `lang-minh-mang/buu-thanh.jpg` | Bửu Thành | CC BY 4.0 | Chainwit. | `Lăng Minh Mạng - Bửu thành (2024) - img 01.jpg` |

**One of these is share-alike as well** — `lang-tu-duc/khiem-cung-mon.jpg`
(CC BY-SA 3.0) — carrying the same obligation as the Hai Bà Trưng and Bia Quốc
Học previews above. That is three share-alike files in the bundle, all of them
cropped and resized, which is a derivative in each case.

## Full-resolution set, staged for offline download

Everything above describes the 480 px files bundled in the app. These are the
~1280 px versions staged by `npm run build-manifest` and uploaded to Cloudinary,
which the app downloads to replace the previews in place.

**Both tiers must come from the same photograph.** The downloaded file
substitutes for the preview at runtime, so a mismatched pair would make the
picture visibly change under the visitor once a download finished. That is why
no full-resolution file exists for any stop whose preview came from a
non-Commons source — those stops stay on their bundled preview, and are the
gaps in the manifest rather than a mistake in it.

Five stops below had no photograph at all before this and gained both tiers.

| File | Licence | Author | Commons file |
| --- | --- | --- | --- |
| `thien-mu-hue/thap-phuoc-duyen.jpg` **(new)** | **CC BY-SA 3.0** | Bùi Thụy Đào Nguyên | `Tháp Phước Duyên.jpg` |
| `lang-tu-duc/minh-khiem-duong.jpg` **(new)** | **CC BY-SA 3.0** | LÊ TẤN LỘC | `Nhà hát Minh Khiêm (Lăng Tự Đức).JPG` |
| `lang-tu-duc/bi-dinh.jpg` **(new)** | **CC BY-SA 3.0** | LÊ TẤN LỘC | `Nhà bia Lăng Tự Đức.JPG` |
| `lang-minh-mang/dai-hong-mon.jpg` **(new)** | CC BY 4.0 | Chainwit. | `Lăng Minh Mạng - Đại Hồng Môn (2024) - img 01.jpg` |
| `lang-minh-mang/cau-thong-minh-chinh-truc.jpg` **(new)** | **CC BY-SA 3.0** | CEphoto, Uwe Aranas | `Hue Vietnam Tomb-of-Emperor-Minh-Mang-13.jpg` |
| `routes/le-loi-hue.jpg` | CC BY 4.0 | Supanut Arunoprayote | `Truong Tien bridge (I).jpg` |
| `le-loi-hue/cau-truong-tien.jpg` | CC BY 4.0 | Chainwit. | as bundled |
| `le-loi-hue/saigon-morin.jpg` | CC BY 4.0 | Chainwit. | as bundled |
| `le-loi-hue/hai-ba-trung.jpg` | **CC BY-SA 3.0** | Lưu Ly | as bundled |
| `le-loi-hue/bia-quoc-hoc.jpg` | **CC BY-SA 4.0** | Christophe95 | as bundled |
| `le-loi-hue/quoc-hoc.jpg` | CC BY 4.0 | Chainwit. | as bundled |
| `lang-tu-duc/xung-khiem-ta.jpg` | CC BY 3.0 | ChieuTimViet | as bundled |
| `lang-tu-duc/khiem-cung-mon.jpg` | **CC BY-SA 3.0** | LÊ TẤN LỘC | as bundled |
| `lang-minh-mang/bi-dinh.jpg` | CC BY 4.0 | Chainwit. | as bundled |
| `lang-minh-mang/hien-duc-mon.jpg` | CC BY 4.0 | Chainwit. | as bundled |
| `lang-minh-mang/minh-lau.jpg` | CC BY 4.0 | Chainwit. | as bundled |
| `lang-minh-mang/buu-thanh.jpg` | CC BY 4.0 | Chainwit. | as bundled |

The `cau-thong-minh-chinh-truc` photograph is the one exception to the
name-it-in-the-title rule used everywhere else here: its title names only the
tomb. It was taken from `Category:Thông Minh Chính Trực Bridge, Tomb of Emperor
Minh Mạng`, where Commons editors placed it, and checked by eye — it shows the
causeway over hồ Tân Nguyệt with its gateway. Categorisation by an editor is
weaker evidence than a title, so re-check it before release.

**Share-alike now runs to seven files**, five of them added here. These are
published to a public CDN as well as bundled, so the obligation is live rather
than theoretical: a credits screen naming author and licence per photograph is
the cheapest way to satisfy every one of them at once.

## Not from Commons — clear these before release

### Destination covers

| File | Supplied from | Note |
| --- | --- | --- |
| `routes/thien-mu-hue.jpg` | `file.huengaynay.vn` (Huế Ngày Nay) | News photograph |
| `routes/lang-minh-mang.jpg` | `statics.vinpearl.com` (Vinpearl) | Commercial marketing image; source was 700 px, so the 800 px bundle is a slight upscale |
| `routes/lang-tu-duc.jpg` | `queenbus.com.vn` | Tour operator's blog; source was 735 px, so a slight upscale. **Origin unknown** — the filename ends `Anh_-Suu-tam`, "photo: collected", so the site is not claiming it either |

All three were supplied by the project owner, cropped to 16:9 and resized to
800 px. The Lăng Tự Đức one replaced a CC BY-SA 4.0 Commons photograph by
Barrysphere (`Tu-Duc-Royal-Tomb.jpg`), which is why the share-alike count above
dropped from four to three.

### Stop previews

| File | Supplied from | Note |
| --- | --- | --- |
| `le-loi-hue/diem-phung-thi.jpg` | `dynamic-media-cdn.tripadvisor.com` | Traveller photograph on TripAdvisor; uploader not identified by the CDN URL. Source was 691 px, so the 480 px preview is a downscale |
| `thien-mu-hue/xe-thich-quang-duc.jpg` | `images2.thanhnien.vn` (Thanh Niên) | News photograph. Cropped to the right of the car to remove a passing visitor |
| `thien-mu-hue/dien-dai-hung.jpg` | `cdn.xanhsm.com` (Xanh SM) | Ride-hailing operator's marketing blog; origin unstated |
| `thien-mu-hue/vuon-thap.jpg` | `cdn.xanhsm.com` (Xanh SM) | As above, and **it arrived watermarked** — a star device top-right and a `yougovn.com` wordmark up the left edge and along the bottom, so the real origin is a third site again. Cropped in on three edges to remove them |

**These seven files are the only bundled images in the repo that do not come
from Wikimedia Commons and carry no stated free licence.** Everything else here
is CC BY, CC BY-SA, CC0 or public domain with the author recorded. News
photographs, marketing images from a hotel group and a ride-hailing operator,
and re-posted images of unstated origin are all presumed all-rights-reserved
unless the publisher says otherwise, so each needs permission or replacing with
a Commons file before the app is distributed. Left in deliberately at the
owner's request, and flagged here so nobody discovers them at release.

Cropping a watermark out removes the credit, not the copyright — `vuon-thap.jpg`
is the weakest of the seven and the first one to replace.

One Chùa Thiên Mụ stop — Đồi Hà Khê — still has no photograph and falls back
to the plain indigo frame, along with three stops at Lăng Tự Đức.

