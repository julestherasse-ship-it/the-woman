import fs from "fs";
import path from "path";
import https from "https";

const OUT = path.join(process.cwd(), "public", "images");
const images = {
  "hero.jpg": "https://salonkee.cloud/be/data/393/coverImage/n-2vJg0ApXax7JRWwW8LrQm-lg--opt",
  "signature.jpg": "https://salonkee.cloud/be/data/393/marketingImages/n-2vJg0ApXaxgzQAd98LrQm-lg--opt",
  "universe.jpg": "https://salonkee.cloud/be/data/393/marketingImages/n-2vJg0ApXa6971e4L8LrQm-lg--opt",
  "head-spa.jpg": "https://salonkee.cloud/be/data/393/service-image/n-2vJg0ApXa6oW4qPl8LrQm-lg--opt",
  "soins-visage.jpg": "https://salonkee.cloud/be/data/393/service-image/n-2vJg0ApXa64L6qpa8LrQm-lg--opt",
  "technologies.jpg": "https://salonkee.cloud/be/data/393/service-image/n-2vJg0ApXa6NonQRO8LrQm-lg--opt",
  "coiffure.jpg": "https://salonkee.cloud/be/data/393/service-image/n-2vJg0ApXa6DYPkDQ8LrQm-lg--opt",
  "anti-age.jpg": "https://salonkee.cloud/be/data/393/marketingImages/K3lNJyPOBfkXyYozUxsDvNfe.jpg-lg--opt",
  "regard.jpg": "https://salonkee.cloud/be/data/393/marketingImages/18b2sguG0uAkRiGDZVZ6wB9Y.jpg-lg--opt",
  "ongles.jpg": "https://salonkee.cloud/be/data/393/marketingImages/mwArPuFXYomOD0CjXz900Zs4.jpg-lg--opt",
  "maquillage.jpg": "https://salonkee.cloud/be/data/393/marketingImages/zYUdvpgs02IQOkfCHNcb7xrI.jpg-lg--opt",
  "bien-etre.jpg": "https://salonkee.cloud/be/data/393/marketingImages/Abx6LTp_g7f1Yj2pICrPaeB-.jpg-lg--opt",
  "gallery-01.jpg": "https://salonkee.cloud/be/data/393/marketingImages/n-2vJg0ApXaxgg42qZ8LrQm-lg--opt",
  "gallery-02.jpg": "https://salonkee.cloud/be/data/393/marketingImages/n-2vJg0ApXaxdkqgXW8LrQm-lg--opt",
  "gallery-03.jpg": "https://salonkee.cloud/be/data/393/marketingImages/n-2vJg0ApXaxdlOWwl8LrQm-lg--opt",
  "gallery-04.jpg": "https://salonkee.cloud/be/data/393/marketingImages/n-2vJg0ApXaxdo4Gl48LrQm-lg--opt",
  "gallery-05.jpg": "https://salonkee.cloud/be/data/393/marketingImages/n-2vJg0ApXaxdAVd2Q8LrQm-lg--opt",
  "gallery-06.jpg": "https://salonkee.cloud/be/data/393/marketingImages/n-2vJg0ApXa6Dm4aMW8LrQm-lg--opt",
  "gallery-07.jpg": "https://salonkee.cloud/be/data/393/marketingImages/zLElNnUscpnbeABZIcQJ_9_W.jpg-lg--opt",
  "gallery-08.jpg": "https://salonkee.cloud/be/data/393/marketingImages/slLkMUU2EkT4mmG_3nNX_og3.jpg-lg--opt",
  "gallery-09.jpg": "https://salonkee.cloud/be/data/393/marketingImages/to6eQ1rPAv49Z7kor9B4Dy3l.jpg-lg--opt",
  "gallery-10.jpg": "https://salonkee.cloud/be/data/393/marketingImages/CpD-Fxvf53RQ0-UCJAUBDzQk.jpg-lg--opt",
  "gallery-11.jpg": "https://salonkee.cloud/be/data/393/marketingImages/JiihtQj6QQKt4hJjerK-FphH.jpeg-lg--opt",
  "gallery-12.jpg": "https://salonkee.cloud/be/data/393/marketingImages/n-2vJg0Ap2MQyl7Qna8LrQm-lg--opt",
};

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { "User-Agent": "Mozilla/5.0" } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        download(res.headers.location, dest).then(resolve).catch(reject);
        return;
      }
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const buf = Buffer.concat(chunks);
        fs.writeFileSync(dest, buf);
        resolve(buf.length);
      });
    }).on("error", reject);
  });
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  for (const [name, url] of Object.entries(images)) {
    const dest = path.join(OUT, name);
    try {
      const size = await download(url, dest);
      console.log(`OK ${name} (${Math.round(size / 1024)}KB)`);
    } catch (e) {
      console.error(`FAIL ${name}:`, e.message);
    }
  }
}

main();
