import type { Stop } from "../types/heritage";

// Google Maps Share → Embed a map. Review the initial view, not just the pin:
// the photographer may stand well outside the stop's arrival radius.
const panoramas: Readonly<Partial<Record<string, string>>> = {
  // Aerial view along the entrance stairs.
  "lang-khai-dinh.cong-lang": "https://www.google.com/maps/embed?pb=!4v1798794603418!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQ0h3SkNzTVE.!2m2!1d16.39857317898289!2d107.5898923192612!3f0!4f-23!5f0.4000000000000002",
  // Stele pavilion from the court.
  "lang-khai-dinh.bi-dinh": "https://www.google.com/maps/embed?pb=!4v1798794603378!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJREU3cV9tNFFF!2m2!1d16.3988867012871!2d107.5902299657341!3f0!4f0!5f0.4000000000000002",
  // Thiên Định façade.
  "lang-khai-dinh.cung-thien-dinh": "https://www.google.com/maps/embed?pb=!4v1798794604005!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRHF2ZUt4Z1FF!2m2!1d16.39917517010851!2d107.5904659302086!3f32!4f12!5f0.4000000000000002",
  // Court and terraces.
  "lang-gia-long.san-chau": "https://www.google.com/maps/embed?pb=!4v1798794688180!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJREVqb3VRWWc.!2m2!1d16.36138627085984!2d107.5967316615229!3f6!4f4!5f0.4000000000000002",
  // Entrance to the worship compound.
  "lang-gia-long.dien-minh-thanh": "https://www.google.com/maps/embed?pb=!4v1798794615918!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRE84dEhpaHdF!2m2!1d16.36167721677378!2d107.5960846185294!3f0!4f6!5f0.4000000000000002",
  // Stele pavilion.
  "lang-gia-long.bi-dinh": "https://www.google.com/maps/embed?pb=!4v1798794627496!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQ3k5NkRWY0E.!2m2!1d16.36161172436156!2d107.5974749726961!3f82!4f0!5f0.4000000000000002",
  // Aerial view of the gate and pavilion.
  "cung-an-dinh.cong-chinh": "https://www.google.com/maps/embed?pb=!4v1798794627407!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRGMwOG1QZEE.!2m2!1d16.45642024098638!2d107.5984209341623!3f324!4f-65!5f0.4000000000000002",
  // Mural beside the staircase.
  "cung-an-dinh.lau-khai-tuong": "https://www.google.com/maps/embed?pb=!4v1798794699804!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQ0V5S3pSTmc.!2m2!1d16.45661959220572!2d107.5982925180062!3f28!4f3!5f0.4000000000000002",
  // Communal house from the yard.
  "duong-no.dinh-lang": "https://www.google.com/maps/embed?pb=!4v1798794639052!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRDQ3TjY5RGc.!2m2!1d16.51231648219587!2d107.6003752694082!3f323!4f6!5f0.4000000000000002",
  // Memorial house from its garden.
  "duong-no.nha-luu-niem": "https://www.google.com/maps/embed?pb=!4v1798794712455!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRGUwc2pWUEE.!2m2!1d16.51251593788745!2d107.6035279188395!3f52!4f3!5f0.4000000000000002",

  // Ngọ Môn, facing the entrance at 315°. Google displays photographer credit.
  "dai-noi-hue.ngo-mon": "https://www.google.com/maps/embed?pb=!4v1798422254148!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRHFqY1A3LVFF!2m2!1d16.46719922566688!2d107.5795763800279!3f315!4f0!5f0.4000000000000002",
  "dai-noi-hue.cau-trung-dao":
    "https://www.google.com/maps/embed?pb=!4v1798477742128!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRHE3ZGlnWEE.!2m2!1d16.46818297702841!2d107.5788228238861!3f323!4f0!5f0.4000000000000002",
  "dai-noi-hue.dien-thai-hoa":
    "https://www.google.com/maps/embed?pb=!4v1798477770324!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQzY5cV9wVFE.!2m2!1d16.46844801549748!2d107.5785839799886!3f323!4f0!5f0.4000000000000002",
  "dai-noi-hue.dai-cung-mon":
    "https://www.google.com/maps/embed?pb=!4v1798477770389!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJQ0VrTkQ3NmdF!2m2!1d16.46919346660815!2d107.5780124711968!3f323!4f0!5f0.4000000000000002",
  "dai-noi-hue.dien-kien-trung":
    "https://www.google.com/maps/embed?pb=!4v1798477797985!6m8!1m7!1sCAoSHENJQUJJaEQyNkZjOHRQOVVMdHBHQW0tMFh2ckc.!2m2!1d16.47055557763024!2d107.5768888716512!3f323!4f0!5f0.4000000000000002",
  "dai-noi-hue.the-mieu":
    "https://www.google.com/maps/embed?pb=!4v1798477752540!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJREVydC1IZGc.!2m2!1d16.46720595978801!2d107.5767892712747!3f323!4f0!5f0.4000000000000002",
  "dai-noi-hue.hien-lam-cac-cuu-dinh":
    "https://www.google.com/maps/embed?pb=!4v1798477903272!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJREVrTldDcHdF!2m2!1d16.46696188543885!2d107.5768169029258!3f143!4f0!5f0.4000000000000002",
  "dai-noi-hue.cung-dien-tho":
    "https://www.google.com/maps/embed?pb=!4v1798477797984!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdNRHd2OTNINWdF!2m2!1d16.4688555831309!2d107.5753416837417!3f143!4f0!5f0.4000000000000002",

  "le-loi-hue.cau-truong-tien":
    "https://www.google.com/maps/embed?pb=!4v1798478371247!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJREVsTldsZFE.!2m2!1d16.4683573331266!2d107.5893912234146!3f340!4f0!5f0.4000000000000002",
  "le-loi-hue.saigon-morin":
    "https://www.google.com/maps/embed?pb=!4v1798478381733!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQy1oT2k3Vnc.!2m2!1d16.46671648555106!2d107.5903678599886!3f220!4f0!5f0.4000000000000002",
  "le-loi-hue.diem-phung-thi":
    "https://www.google.com/maps/embed?pb=!4v1798478749115!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJREVycmVobWdF!2m2!1d16.46703666728669!2d107.5897033132758!3f355!4f0!5f0.4000000000000002",
  "le-loi-hue.hai-ba-trung":
    "https://www.google.com/maps/embed?pb=!4v1798478371194!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRHRtb3pSMFFF!2m2!1d16.46185216208997!2d107.5842769202511!3f135!4f0!5f0.4000000000000002",
  "le-loi-hue.bia-quoc-hoc":
    "https://www.google.com/maps/embed?pb=!4v1798478348161!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQzRuUF9lV2c.!2m2!1d16.46090212961055!2d107.5825445719231!3f320!4f0!5f0.4000000000000002",
  "le-loi-hue.quoc-hoc":
    "https://www.google.com/maps/embed?pb=!4v1798478395732!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJQ0V5S3pSMFFF!2m2!1d16.46080758906258!2d107.5825797894858!3f145!4f0!5f0.4000000000000002",

  "thien-mu-hue.doi-ha-khe":
    "https://www.google.com/maps/embed?pb=!4v1798478468316!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQ1dsczJiQlE.!2m2!1d16.45191834459048!2d107.5450723578798!3f170!4f0!5f0.4000000000000002",
  "thien-mu-hue.thap-phuoc-duyen":
    "https://www.google.com/maps/embed?pb=!4v1798478351706!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJREY4ZHktUXc.!2m2!1d16.45236259470949!2d107.5450309153088!3f345!4f0!5f0.4000000000000002",
  "thien-mu-hue.dien-dai-hung":
    "https://www.google.com/maps/embed?pb=!4v1798478728320!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRHFoZkh0NXdF!2m2!1d16.45290032275215!2d107.5448899745003!3f348!4f0!5f0.4000000000000002",
  "thien-mu-hue.vuon-thap":
    "https://www.google.com/maps/embed?pb=!4v1798478583089!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJREU3b0xjM3dF!2m2!1d16.4545200120678!2d107.5444450318077!3f345!4f0!5f0.4000000000000002",
  "lang-tu-duc.xung-khiem-ta":
    "https://www.google.com/maps/embed?pb=!4v1798478478481!6m8!1m7!1sCAoSHENJQUJJaEFBM2lsVy15Ul9FMmZvbmZVQUItSlo.!2m2!1d16.43271107960305!2d107.5669446377145!3f15!4f0!5f0.4000000000000002",
  "lang-tu-duc.khiem-cung-mon":
    "https://www.google.com/maps/embed?pb=!4v1798478420418!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJREVfcXZ5Znc.!2m2!1d16.43251742228547!2d107.5666278788178!3f270!4f0!5f0.4000000000000002",
  "lang-tu-duc.minh-khiem-duong":
    "https://www.google.com/maps/embed?pb=!4v1798478749278!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJREV2b0tocVFF!2m2!1d16.43281264161897!2d107.565705776653!3f255!4f0!5f0.4000000000000002",
  "lang-tu-duc.bi-dinh":
    "https://www.google.com/maps/embed?pb=!4v1798478880726!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRHFoZmY3S2c.!2m2!1d16.43319636214029!2d107.56537141156!3f240!4f0!5f0.4000000000000002",
  "lang-tu-duc.buu-thanh":
    "https://www.google.com/maps/embed?pb=!4v1798478880652!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQ2UtdW5YVnc.!2m2!1d16.43305030947127!2d107.5645629053024!3f249!4f0!5f0.4000000000000002",
  "lang-tu-duc.lang-khiem-tho":
    "https://www.google.com/maps/embed?pb=!4v1798478880695!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRHFqZjJqeVFF!2m2!1d16.43430638728567!2d107.5650894183148!3f326!4f0!5f0.4000000000000002",

  "lang-minh-mang.dai-hong-mon":
    "https://www.google.com/maps/embed?pb=!4v1798478604206!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJRHR1NXFWdndF!2m2!1d16.38749969784491!2d107.5705724024903!3f100!4f0!5f0.4000000000000002",
  "lang-minh-mang.bi-dinh":
    "https://www.google.com/maps/embed?pb=!4v1798478457801!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRHR1NXFWWHc.!2m2!1d16.38750809194261!2d107.5703835003484!3f279!4f0!5f0.4000000000000002",
  "lang-minh-mang.hien-duc-mon":
    "https://www.google.com/maps/embed?pb=!4v1798478896002!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRHR1OWJZZWc.!2m2!1d16.38761211788758!2d107.5695497861229!3f303!4f0!5f0.4000000000000002",
  "lang-minh-mang.minh-lau":
    "https://www.google.com/maps/embed?pb=!4v1798478684686!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJRGN6WTZSTFE.!2m2!1d16.38772044333167!2d107.568053296794!3f100!4f0!5f0.4000000000000002",
  "lang-minh-mang.cau-thong-minh-chinh-truc":
    "https://www.google.com/maps/embed?pb=!4v1798478891004!6m8!1m7!1sCAoSF0NJSE0wb2dLRUlDQWdJQ0U2NlNPbFFF!2m2!1d16.38781877987073!2d107.5678863384758!3f196!4f0!5f0.4000000000000002",
  "lang-minh-mang.buu-thanh":
    "https://www.google.com/maps/embed?pb=!4v1798478502324!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQzQ5YmIwRHc.!2m2!1d16.38788468211784!2d107.5675095313603!3f273!4f0!5f0.4000000000000002",
};

export function panoramaUrl(id: string) {
  return panoramas[id];
}

export function tourCompleted(
  stopId: string,
  activeId: string | null,
  finished: boolean,
  busy: boolean,
) {
  return !busy && activeId === stopId && finished;
}

export function tourScene(stops: Stop[], activeId: string | null, playing: boolean) {
  const stop = playing && stops.find(item => item.id === activeId);
  return stop ? { stop, url: panoramaUrl(stop.id) } : undefined;
}
