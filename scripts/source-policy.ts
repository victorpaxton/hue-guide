// Pin individual publications: even government sites can republish news.
// Read the complete document and check each claim before adding a URL.
const publications = new Set([
  "https://artsandculture.google.com/story/8AICSDNH8yJsJQ",
  "https://artsandculture.google.com/story/once-upon-a-dynasty-quang-binh-tourism-department/VAXx5ELTLuXLLQ?hl=vi",
  "https://bthcm.hue.gov.vn/Di-t%c3%adch-ch%e1%bb%a7-t%e1%bb%8bch-H%e1%bb%93-Ch%c3%ad-Minh/H%e1%bb%87-th%e1%bb%91ng-di-t%c3%adch-l%c6%b0u-ni%e1%bb%87m-H%e1%bb%93-Ch%c3%ad-Minh-t%e1%ba%a1i-th%c3%a0nh-ph%e1%bb%91-Hu%e1%ba%bf/Th%c3%b4ng-tin-c%c3%a1c-di-t%c3%adch/tid/Truong-Quoc-Hoc-Hue.html/pid/68/cid/63/",
  "https://dsvh.gov.vn/di-tich-lich-su-va-kien-truc-nghe-thuat-quan-the-kien-truc-co-do-hue-2944",
  "https://hue.gov.vn/Du-dia-chi/tb/Dien-Thai-Hoa-619755",
  "https://hueworldheritage.org.vn/Di-san/Chi-tiet/tid/Bia-Khiem-Cung-Ky-Khiem-Lang-lang-Hoang-de-Tu-Duc/pid/6102E081-AD8E-4233-ADBE-AFB60104D5FE/cid/EC011130-B2C1-47C9-BCAD-AE660087B097",
  "https://hueworldheritage.org.vn/Di-san/Chi-tiet/tid/LANG-HOANG-DE-MINH-MANG-Hieu-Lang.html/pid/447/cid/87",
  "https://hueworldheritage.org.vn/Di-san/Chi-tiet/tid/LANG-HOANG-DE-TU-DUC-Khiem-Lang.html/pid/1215/cid/87",
  "https://hueworldheritage.org.vn/tabid/48/language/vi-VN/Default.aspx/tid/%eb%94%94%ec%97%94%eb%81%bc%ec%97%94%ec%ad%9dDIEN-KIEN-TRUNG-%e5%bb%ba%e4%b8%ad%e6%ae%bf-%ea%b1%b4%ec%a4%91%ec%a0%84.html/pid/3753/cid/255",
  "https://hueworldheritage.org.vn/tabid/48/language/vi-VN/Default.aspx/tid/%eb%9c%a8%ea%bb%8c%ed%83%80%ec%9d%b8TU-CAM-THANH-%e7%b4%ab%e7%a6%81%e5%9f%8e-%ec%9e%90%ea%b8%88%ec%84%b1.html/pid/3746/cid/255",
  "https://hueworldheritage.org.vn/tabid/48/language/vi-VN/Default.aspx/tid/%ec%9d%91%ec%98%a4%eb%aa%acNGO-MON-%e5%8d%88%e9%96%80-%ec%98%a4%eb%ac%b8.html/pid/3738/cid/255",
  "https://hueworldheritage.org.vn/tabid/48/language/vi-VN/Default.aspx/tid/Bia-%e2%80%9cNgu-kien-Thien-Mu-Tu%e2%80%9d-cua-chua-Nguyen-Phuc-Chu.html/pid/507/cid/126",
  "https://hueworldheritage.org.vn/tabid/48/language/vi-VN/Default.aspx/tid/CHINH-DIEN-DIEN-THO-%ec%97%b0%ec%88%98%ea%b6%81-%ec%a4%91%ec%8b%ac%ec%a0%84%ea%b0%81-%e6%ad%a3%e6%ae%bf%e5%bb%b6%e5%a3%bd.html/pid/3763/cid/255",
  "https://hueworldheritage.org.vn/tabid/48/language/vi-VN/Default.aspx/tid/CUNG-DIEN-THO-%ec%97%b0%ec%88%98%ea%b6%81-%e5%bb%b6%e5%a3%bd%e5%ae%ae.html/pid/3762/cid/255",
  "https://hueworldheritage.org.vn/tabid/48/language/vi-VN/Default.aspx/tid/CUU-DINH-%ea%b5%ac%ec%a0%95-%e4%b9%9d%e9%bc%8e.html/pid/3775/cid/255",
  "https://hueworldheritage.org.vn/tabid/48/language/vi-VN/Default.aspx/tid/Dai-Hong-Chung-chua-Thien-Mu.html/pid/2687/cid/126",
  "https://hueworldheritage.org.vn/tabid/48/language/vi-VN/Default.aspx/tid/HIEN-LAM-CAC-%ed%98%84%eb%9e%8c%ea%b0%81-%e9%a1%af%e8%87%a8%e9%96%a3.html/pid/3774/cid/255",
  "https://hueworldheritage.org.vn/tabid/48/language/vi-VN/Default.aspx/tid/THE-MIEU-THE-TO-MIEU%ec%84%b8%eb%ac%98-%e4%b8%96%e5%bb%9f.html/pid/3773/cid/255",
  "https://khamphahue.com.vn/Du-lich/Chi-tiet/tid/Chua-Thien-Mu.html/pid/7243/cid/165",
  "https://luutru.gov.vn/cong-bo-gioi-thieu-tai-lieu/dien-thai-hoa-cung-dien-mot-thuo-vang-son.htm",
  "https://mocban.vn/cuu-dinh-trieu-nguyen/",
  "https://mocban.vn/hoa-thuong-thich-quang-duc-tu-thieu-goc-nhin-tu-ho-so-luu-tru/",
  "https://mocban.vn/qua-trinh-xay-dung-hieu-lang-noi-an-tang-vua-minh-mang/",
  "https://mocban.vn/truong-dong-khanh-hue-va-su-hinh-thanh-trong-boi-canh-giao-duc-nu-gioi-dau-the-ky-xx/",
  "https://morinhotel.com.vn/lich-su/",
  "https://tapchisonghuong.com.vn/tap-chi/c371/n25392/Dai-Chie-n-si-tran-vong-mot-kien-truc-nghe-thuat-ben-bo-song-Huong.html",
  "https://tapchisonghuong.com.vn/tin-tuc/p11/c34/n34687/Su-goi-tuong-trong-tac-pham-dieu-khac-cua-Diem-Phung-Thi.html",
  "https://tapchisonghuong.com.vn/tin-tuc/p2/c15/n3135/Chua-Linh-Mu-mot-mien-tam-thuc-va-tinh-cam-cua-nguoi-dan-Hue.html",
  "https://tapchisonghuong.com.vn/tin-tuc/p2/c15/n31395/Minh-Khiem-duong-mot-nha-hat-doc-dao-o-lang-Tu-Duc.html",
  "https://tapchisonghuong.com.vn/tin-tuc/p2/c15/n6714/Chua-Thien-Mu-qua-mot-so-bai-van-bia.html",
  "https://tapchisonghuong.com.vn/tin-tuc/p2/c15/n6787/Nhung-net-don-gian-co-ich-trong-kien-truc-lang-Minh-Mang.html",
  "https://tapchisonghuong.com.vn/tin-tuc/p39/c54/n13276/Cau-Truong-Tien-co-tu-luc-nao.html",
  "https://tapchisonghuong.com.vn/tin-tuc/p8/c28/n10979/Lai-noi-chuyen-cau-Trang-Tien.html",
  "https://www.mowcapunesco.org/register/bas-reliefs-on-the-nine-bronze-urns-in-hue-imperial-palace-2024/",
]);

export function acceptedSource(url: string): boolean {
  return publications.has(url);
}
