// V-UPS Pro 1.2.2 – chạy offline
const CACHE = 'vups-5a9e085d80';
const PRECACHE = ["./","./_expo/static/js/web/[id]-2b1b9b37f6bbfbd9e6c1858385766f45.js","./_expo/static/js/web/[id]-ac77e02f5fdac24beab8bcde6fd40308.js","./_expo/static/js/web/__common-761b664bb1d5aff8002e1e0802d6f46a.js","./_expo/static/js/web/__expo-metro-runtime-b6df207378fad70f7d5676de945fdb11.js","./_expo/static/js/web/_layout-1bb4100151ce750ce27c77e6695e5188.js","./_expo/static/js/web/_layout-6ca429f2557a1c645e206d612abae07e.js","./_expo/static/js/web/catalog-0b65f0cb942e3a591072f6a2da89a3ee.js","./_expo/static/js/web/entry-525bebd47067ecbb6dd0e632b7835b43.js","./_expo/static/js/web/guide-23cebc1c1e792cb97ebddcc01ad46c31.js","./_expo/static/js/web/index-1e3d056d70dd5e5169538e5706b82347.js","./_expo/static/js/web/projects-167ec584ab4d47bd8513709209429975.js","./apple-touch-icon.png","./assets/assets/icon.87a75ef4a8197bee99ad45c99c4a108c.png","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","./favicon-32.png","./favicon.ico","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./manifest.webmanifest","./metadata.json","./index.html"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Trang: ưu tiên mạng để nhận bản mới, mất mạng thì dùng bản đã lưu.
    e.respondWith(fetch(req).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy));
    return res;
  })));
});
