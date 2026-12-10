import type { Brand } from "./brands";
import image55403 from "@/assets/official-product-55403.png.asset.json";
import image55405 from "@/assets/official-product-55405.png.asset.json";
import image55256 from "@/assets/official-product-55256.png.asset.json";
import image55255 from "@/assets/official-product-55255.png.asset.json";
import image54457 from "@/assets/official-product-54457.png.asset.json";
import image50978 from "@/assets/official-product-50978.png.asset.json";
import image50977 from "@/assets/official-product-50977.png.asset.json";
import image50975 from "@/assets/official-product-50975.png.asset.json";
import image50968 from "@/assets/official-product-50968.png.asset.json";
import image50960 from "@/assets/official-product-50960.png.asset.json";
import image50916 from "@/assets/official-product-50916.png.asset.json";
import image52996 from "@/assets/official-product-52996.png.asset.json";
import image50953 from "@/assets/official-product-50953.png.asset.json";
import image50984 from "@/assets/official-product-50984.png.asset.json";
import image50973 from "@/assets/official-product-50973.png.asset.json";
import image50964 from "@/assets/official-product-50964.png.asset.json";
import image50972 from "@/assets/official-product-50972.png.asset.json";
import image50966 from "@/assets/official-product-50966.png.asset.json";
import image52998 from "@/assets/official-product-52998.png.asset.json";
import image50952 from "@/assets/official-product-50952.png.asset.json";
import image53000 from "@/assets/official-product-53000.png.asset.json";
import image52999 from "@/assets/official-product-52999.png.asset.json";
import image50927 from "@/assets/official-product-50927.png.asset.json";
import image50974 from "@/assets/official-product-50974.png.asset.json";
import image50925 from "@/assets/official-product-50925.png.asset.json";
import image52997 from "@/assets/official-product-52997.png.asset.json";
import image50917 from "@/assets/official-product-50917.png.asset.json";
import image50959 from "@/assets/official-product-50959.png.asset.json";
import image53005 from "@/assets/official-product-53005.png.asset.json";
import image53004 from "@/assets/official-product-53004.png.asset.json";
import image53422 from "@/assets/official-product-53422.png.asset.json";
import image54478 from "@/assets/official-product-54478.png.asset.json";
import image53409 from "@/assets/official-product-53409.png.asset.json";
import image54477 from "@/assets/official-product-54477.png.asset.json";
import image54742 from "@/assets/official-product-54742.png.asset.json";
import image55455 from "@/assets/official-product-55455.png.asset.json";

export type Product = { id: string; nameAr: string; brand: Brand["slug"]; price: number; compareAt?: number; image: string; featured?: boolean; size?: string; sourceUrl?: string };

// Public retail catalog observed on the official Arabic storefront, 2026-12-08.
export const PRODUCTS: Product[] = [
  {"id": "official-55403", "nameAr": "مياه معدنية طبيعية غازية نكهة المستكة 250 مل", "brand": "rawdatain", "price": 4.0, "size": "24 عبوة\n                         · \n                        250 مل 6.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/640017-myh-m-dny-tby-y-gzy-nkh-lmstk-250-ml-55403", "image": image55403.url},
  {"id": "official-55405", "nameAr": "مياه معدنية طبيعية غازية نكهة  الباشن فروت250 مل", "brand": "rawdatain", "price": 4.0, "size": "24 عبوة\n                         · \n                        250 مل 6.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/640019-myh-m-dny-tby-y-gzy-nkh-lbshn-frwt250-ml-55405", "image": image55405.url},
  {"id": "official-55256", "nameAr": "روضتين قهوة باردة 250 مل( باكيت × 6عبوة)", "brand": "rawdatain", "price": 6.3, "size": "", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/860002-rwdtyn-qhw-brd-250-ml-bkyt-x-6-bw-55256", "image": image55256.url},
  {"id": "official-55255", "nameAr": "روضتين قهوة باردة 250مل ( كرتون ×24 عبوة)", "brand": "rawdatain", "price": 25.2, "size": "", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/860001-rwdtyn-qhw-brd-250ml-krtwn-x24-bw-55255", "image": image55255.url},
  {"id": "official-54457", "nameAr": "بلـوم تفاح - عصير غازي  -عبوة المنيوم- 250مل شد 24", "brand": "bloom", "price": 6.0, "size": "24 عبوة\n                         · \n                        250 مل 6.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/640010-blwm-tfh-syr-gzy-bw-lmnywm-250ml-shd-24-54457", "image": image54457.url},
  {"id": "official-50978", "nameAr": "مياه ابيار 500 مل كرتون شد24", "brand": "abyar", "price": 0.7, "size": "24 عبوة\n                         · \n                        500 مل 12.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/830005-myh-byr-500-ml-krtwn-shd24-50978", "image": image50978.url},
  {"id": "official-50977", "nameAr": "مياه أبيار حجم 5 جالون", "brand": "abyar", "price": 0.95, "size": "عبوة واحدة\n                         · \n                        5 جالون", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/830004-myh-byr-hjm-5-jlwn-50977", "image": image50977.url},
  {"id": "official-50975", "nameAr": "أبيار مياه شرب نقية 4 جالون", "brand": "abyar", "price": 0.9, "size": "عبوة واحدة\n                         · \n                        4 جالون", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/830002-byr-myh-shrb-nqy-4-jlwn-50975", "image": image50975.url},
  {"id": "official-50968", "nameAr": "مياه الروضتين مياه معدنية طبيعية بنكهة اللقاح عبوة بلاستيك 200 مل شد 12", "brand": "rawdatain", "price": 1.1, "size": "200 مل", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/680010-myh-lrwdtyn-myh-m-dny-tby-y-bnkh-llqh-bw-blstyk-200-ml-shd-12-50968", "image": image50968.url},
  {"id": "official-50960", "nameAr": "وطنى مياه شرب قلوية عبوة بلاستيك 19لتر", "brand": "watani", "price": 0.95, "size": "عبوة واحدة\n                         · \n                        19 لتر", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/660015-wtn-myh-shrb-qlwy-bw-blstyk-19ltr-50960", "image": image50960.url},
  {"id": "official-50916", "nameAr": "مياه معدنية علامة الروضتين 1.5 لتر شد 12", "brand": "rawdatain", "price": 0.85, "size": "12 عبوة\n                         · \n                        1.5 لتر 18.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/610001-myh-m-dny-lm-lrwdtyn-1-5-ltr-shd-12-50916", "image": image50916.url},
  {"id": "official-52996", "nameAr": "روضتين مياه معدنية طبيعية عبوة زجاجية 240 مل شد 24", "brand": "rawdatain", "price": 4.3, "size": "24 عبوة\n                         · \n                        240 مل 5.76 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/630003-rwdtyn-myh-m-dny-tby-y-bw-zjjy-240-ml-shd-24-52996", "image": image52996.url},
  {"id": "official-50953", "nameAr": "مياه شرب نقية معبأة قليلة الصوديوم وطني عبوة بلاستيك 275 مل شد 20", "brand": "watani", "price": 0.65, "size": "", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/660002-myh-shrb-nqy-m-b-qlyl-lswdywm-wtny-bw-blstyk-275-ml-shd-20-50953", "image": image50953.url},
  {"id": "official-50984", "nameAr": "مياه شرب معبأة عبوة بلاستيك أبيار 200 مل شد 20", "brand": "abyar", "price": 0.56, "size": "20 عبوة\n                         · \n                        200 مل 4.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/830011-myh-shrb-m-b-bw-blstyk-byr-200-ml-shd-20-50984", "image": image50984.url},
  {"id": "official-50973", "nameAr": "مياه معدنية روضتين 5 جالون", "brand": "rawdatain", "price": 0.95, "size": "عبوة واحدة\n                         · \n                        19 لتر", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/690002-myh-m-dny-rwdtyn-5-jlwn-50973", "image": image50973.url},
  {"id": "official-50964", "nameAr": "مياه الروضتين مياه معدنية طبيعية عبوة بلاستيك 200 مل شد 20", "brand": "rawdatain", "price": 0.56, "size": "", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/680006-myh-lrwdtyn-myh-m-dny-tby-y-bw-blstyk-200-ml-shd-20-50964", "image": image50964.url},
  {"id": "official-50972", "nameAr": "مياه روضتين 4 جالون", "brand": "rawdatain", "price": 0.9, "size": "عبوة واحدة\n                         · \n                        4 جالون", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/690001-myh-rwdtyn-4-jlwn-50972", "image": image50972.url},
  {"id": "official-50966", "nameAr": "مياه الروضتين مياه معدنية طبيعية بنكهة الزهر عبوة بلاستيك 200 مل شد 12", "brand": "rawdatain", "price": 0.85, "size": "", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/680008-myh-lrwdtyn-myh-m-dny-tby-y-bnkh-lzhr-bw-blstyk-200-ml-shd-12-50966", "image": image50966.url},
  {"id": "official-52998", "nameAr": "روضتين مياه معدنية طبيعية مكربنة عبوة زجاجية 240 مل شد 24", "brand": "rawdatain", "price": 4.8, "size": "250", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/630015-rwdtyn-myh-m-dny-tby-y-mkrbn-bw-zjjy-240-ml-shd-24-52998", "image": image52998.url},
  {"id": "official-50952", "nameAr": "مياه شرب نقية معبأة قليلة الصوديوم وطني عبوة بلاستيك 200 مل شد 20", "brand": "watani", "price": 0.56, "size": "20 عبوة\n                         · \n                        200 مل 4.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/660001-myh-shrb-nqy-m-b-qlyl-lswdywm-wtny-bw-blstyk-200-ml-shd-20-50952", "image": image50952.url},
  {"id": "official-53000", "nameAr": "روضتين مياه معدنية طبيعية مكربنة بنكهة الليم والليمون عبوة زجاجية 240 مل شد 24", "brand": "rawdatain", "price": 5.15, "size": "24 عبوة\n                         · \n                        240 مل 5.76 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/630017-rwdtyn-myh-m-dny-tby-y-mkrbn-bnkh-llym-wllymwn-bw-zjjy-240-ml-shd-24-53000?page=2", "image": image53000.url},
  {"id": "official-52999", "nameAr": "روضتين مياه معدنية طبيعية مكربنة عبوة زجاجية 430 مل شد 24", "brand": "rawdatain", "price": 5.65, "size": "24 عبوة\n                         · \n                        430 مل 10.32 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/630016-rwdtyn-myh-m-dny-tby-y-mkrbn-bw-zjjy-430-ml-shd-24-52999?page=2", "image": image52999.url},
  {"id": "official-50927", "nameAr": "مياه روضتين 330 مل شد20", "brand": "rawdatain", "price": 0.65, "size": "20 عبوة\n                         · \n                        330 مل 6.60 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/620001-myh-rwdtyn-330-ml-shd20-50927?page=2", "image": image50927.url},
  {"id": "official-50974", "nameAr": "مياه ابيار 275 مل شد 20", "brand": "abyar", "price": 0.65, "size": "", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/830001-myh-byr-275-ml-shd-20-50974?page=2", "image": image50974.url},
  {"id": "official-50925", "nameAr": "مياه معدنية علامة الروضتين 0.5 لتر شد 20", "brand": "rawdatain", "price": 0.75, "size": "20 عبوة\n                         · \n                        500 مل 10.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/610010-myh-m-dny-lm-lrwdtyn-0-5-ltr-shd-20-50925?page=2", "image": image50925.url},
  {"id": "official-52997", "nameAr": "روضتين مياه معدنية طبيعية عبوة زجاجية 430 مل شد 24", "brand": "rawdatain", "price": 5.15, "size": "24 عبوة\n                         · \n                        240 مل 5.76 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/630004-rwdtyn-myh-m-dny-tby-y-bw-zjjy-430-ml-shd-24-52997?page=2", "image": image52997.url},
  {"id": "official-50917", "nameAr": "مياه معدنية نقية الروضتين عبوة بلاستيك 1.5 لتر شد 6", "brand": "rawdatain", "price": 0.46, "size": "6 عبوات", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/610002-myh-m-dny-nqy-lrwdtyn-bw-blstyk-1-5-ltr-shd-6-50917?page=2", "image": image50917.url},
  {"id": "official-50959", "nameAr": "وطنى مياه شرب قلوية عبوة بلاستيك 15.1 لتر", "brand": "watani", "price": 0.9, "size": "عبوة واحدة", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/660014-wtn-myh-shrb-qlwy-bw-blstyk-15-1-ltr-50959?page=2", "image": image50959.url},
  {"id": "official-53005", "nameAr": "روضتين مياه معدنية طبيعية مكربنة بنكهة الفراولة -عبوة المنيوم - خالي من السكر250مل شد 24", "brand": "rawdatain", "price": 4.0, "size": "24 عبوة\n                         · \n                        250 مل 6.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/640006-rwdtyn-myh-m-dny-tby-y-mkrbn-bnkh-lfrwl-bw-lmnywm-khly-mn-lskr250ml-shd-24-53005?page=2", "image": image53005.url},
  {"id": "official-53004", "nameAr": "روضتين مياه معدنية طبيعية مكربنة بنكهة الليم والليمون -عبوة المنيوم - خالي من السكر  250مل شد 24", "brand": "rawdatain", "price": 4.0, "size": "24 عبوة\n                         · \n                        250 مل 6.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/640005-rwdtyn-myh-m-dny-tby-y-mkrbn-bnkh-llym-wllymwn-bw-lmnywm-khly-mn-lskr-250ml-shd-24-53004?page=2", "image": image53004.url},
  {"id": "official-53422", "nameAr": "روضتين مياه معدنية طبيعية غازية عبوة المنيوم 250 مل شد 24", "brand": "rawdatain", "price": 4.0, "size": "24 عبوة\n                         · \n                        250 مل 6.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/640003-rwdtyn-myh-m-dny-tby-y-gzy-bw-lmnywm-250-ml-shd-24-53422?page=2", "image": image53422.url},
  {"id": "official-54478", "nameAr": "روضتين مياه غازية - نكهة الخوخ 250 مل شد 24", "brand": "rawdatain", "price": 4.0, "size": "24 عبوة\n                         · \n                        250 مل 6.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/640014-rwdtyn-myh-gzy-nkh-lkhwkh-250-ml-shd-24-54478?page=2", "image": image54478.url},
  {"id": "official-53409", "nameAr": "مياه الروضتين مياه معدنية طبيعية بنكهة الورد عبوة بلاستيك 200 مل شد 12", "brand": "rawdatain", "price": 0.85, "size": "", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/680007-myh-lrwdtyn-myh-m-dny-tby-y-bnkh-lwrd-bw-blstyk-200-ml-shd-12-53409?page=2", "image": image53409.url},
  {"id": "official-54477", "nameAr": "مشروب بارد مشروب غازي البرتقال 250 مل شد 24", "brand": "bared", "price": 2.4, "size": "24 عبوة\n                         · \n                        250 مل 6.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/640013-mshrwb-brd-mshrwb-gzy-lbrtql-250-ml-shd-24-54477?page=2", "image": image54477.url},
  {"id": "official-54742", "nameAr": "مشروب غازي بارد كولا 250 مل شد 24", "brand": "bared", "price": 2.4, "size": "24 عبوة\n                         · \n                        250 مل 6.00 لتر إجمالًا", "featured": false, "sourceUrl": "https://store.alrawdatain.com/ar/shop/640016-mshrwb-gzy-brd-kwl-250-ml-shd-24-54742?page=2", "image": image54742.url},
  {"id": "official-55455", "nameAr": "روضتين برو وتر -  مياه تحضير القهوه 1.5 لتر × 12", "brand": "rawdatain", "price": 3.0, "size": "12 عبوة\n                         · \n                        1.5 لتر 18.00 لتر إجمالًا", "featured": true, "sourceUrl": "https://store.alrawdatain.com/ar/shop/610024-rwdtyn-brw-wtr-myh-thdyr-lqhwh-1-5-ltr-x-12-55455?page=2", "image": image55455.url},
];

export const TOTAL_PRODUCTS = PRODUCTS.length;
export function formatKWD(n: number) { return n.toFixed(3) + " د.ك"; }
