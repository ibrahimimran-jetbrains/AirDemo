# AirDemo

[React](https://react.dev/) 19 और [Vite](https://vite.dev/) से बना एक बेहद सरल "Hello World" ऐप्लिकेशन।

*(English version: [README.md](./README.md))*

## शुरुआत कैसे करें

```bash
npm install
npm run dev
```

डेव सर्वर एक लोकल URL प्रिंट करता है (डिफ़ॉल्ट रूप से [http://localhost:5173](http://localhost:5173)) और Hot Module Replacement को सपोर्ट करता है — `src/App.jsx` में बदलाव कीजिए और पेज रीलोड के बिना अपडेट हो जाएगा।

## स्क्रिप्ट्स

| कमांड | विवरण |
| --- | --- |
| `npm run dev` | HMR के साथ Vite डेव सर्वर चालू करता है |
| `npm run build` | `dist/` में प्रोडक्शन बिल्ड बनाता है |
| `npm run preview` | बनी हुई `dist/` आउटपुट को लोकली सर्व करता है |
| `npm run lint` | [Oxlint](https://oxc.rs) से प्रोजेक्ट को लिंट करता है |

## प्रोजेक्ट की संरचना

```
index.html        एंट्री HTML; src/main.jsx को लोड करता है
src/main.jsx      React StrictMode में <App /> को #root पर माउंट करता है
src/App.jsx       Hello World कंपोनेंट
src/index.css     डिज़ाइन टोकन (लाइट/डार्क) और बेसिक एलिमेंट स्टाइल्स
src/App.css       <App /> से जुड़े लेआउट और स्टाइल्स
public/           स्टैटिक एसेट्स, जो साइट रूट से जैसे हैं वैसे ही सर्व होते हैं
```

स्टाइलिंग के लिए सादा CSS इस्तेमाल होता है, जिसमें कस्टम प्रॉपर्टीज़ `src/index.css` में परिभाषित हैं। लाइट और डार्क थीम `prefers-color-scheme` के ज़रिए अपने आप संभाली जाती हैं, इसलिए हार्ड-कोडेड रंगों की जगह मौजूदा टोकन (`--text`, `--text-h`, `--bg`, `--border`, `--code-bg`) का ही उपयोग करें।
