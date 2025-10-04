// 🔹 إنشاء حركة 3D لأوراق النقد والذهب
const count = 25;
for (let i = 0; i < count; i++) {
  const el = document.createElement('div');
  el.className = Math.random() > 0.5 ? 'money element' : 'gold element';
  el.style.left = Math.random() * 100 + 'vw';
  el.style.animationDuration = (8 + Math.random() * 8) + 's';
  el.style.animationDelay = Math.random() * 5 + 's';
  el.style.transform = `rotateY(${Math.random()*360}deg) rotateX(${Math.random()*360}deg)`;
  document.body.appendChild(el);
}

// 🔹 العناصر
const ouncePriceEl = document.getElementById("ouncePrice");
const gramPriceEl = document.getElementById("gramPrice");
const gold21El = document.getElementById("gold21");
const gold18El = document.getElementById("gold18");
const countrySelect = document.getElementById("country");

// 🔹 API مجانية لمتابعة أسعار الذهب (من موقع رسمي)
const GOLD_API = "https://api.metals.dev/v1/latest?api_key=demo&base=USD&symbols=XAU";
const EXCHANGE_API = "https://api.exchangerate.host/latest";

// 🔹 جلب السعر
async function fetchGoldPrice() {
  try {
    const [goldRes, exchangeRes] = await Promise.all([
      fetch(GOLD_API),
      fetch(EXCHANGE_API)
    ]);
    const goldData = await goldRes.json();
    const exchangeData = await exchangeRes.json();

    const ounceUSD = goldData?.rates?.XAU ? 1 / goldData.rates.XAU : 2400; // سعر تقريبي fallback
    const gramUSD = ounceUSD / 31.1;

    const currency = countrySelect.value;
    const rate = exchangeData.rates[currency] || 1;
    const gramLocal = gramUSD * rate;

    ouncePriceEl.textContent = `سعر الأونصة: ${ounceUSD.toFixed(2)} دولار`;
    gramPriceEl.textContent = `عيار 24: ${gramLocal.toFixed(2)} ${currency}`;
    gold21El.textContent = `عيار 21: ${(gramLocal * 0.875).toFixed(2)} ${currency}`;
    gold18El.textContent = `عيار 18: ${(gramLocal * 0.75).toFixed(2)} ${currency}`;

  } catch (err) {
    ouncePriceEl.textContent = "تعذر جلب السعر ❌";
    console.error("خطأ في الجلب:", err);
  }
}

// 🔹 الأزرار
document.getElementById("calculate").onclick = fetchGoldPrice;
document.getElementById("recalculate").onclick = fetchGoldPrice;
document.getElementById("home").onclick = () => window.location.href = "index.html";

// تشغيل أولي
fetchGoldPrice();