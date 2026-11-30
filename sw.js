// V-UPS Pro 1.2.4 – chạy offline
const CACHE = 'vups-17728a7218';
const PRECACHE = ["./","./_expo/static/js/web/[id]-18ca1eb1cf8a36f9050f0a96d36ce2eb.js","./_expo/static/js/web/[id]-5b13980a1a884bbd65228c41019ee097.js","./_expo/static/js/web/__common-4abf3c3fbbbba7da49cb9d66cd86b752.js","./_expo/static/js/web/__expo-metro-runtime-b6df207378fad70f7d5676de945fdb11.js","./_expo/static/js/web/_layout-1bb4100151ce750ce27c77e6695e5188.js","./_expo/static/js/web/_layout-a474750c81a5842906a6c9258d91f2b6.js","./_expo/static/js/web/catalog-bdac0422d97bd600a45b5e662672103d.js","./_expo/static/js/web/entry-24ae37685bd0f55056a4e11f90438fda.js","./_expo/static/js/web/guide-89ce5396e1fd6a10411ed6cf19366106.js","./_expo/static/js/web/index-22cc99b473eca835bcbdd989e6dcfccc.js","./_expo/static/js/web/projects-92fce1fbb8b312a7a4e70c13b5b43a1f.js","./apple-touch-icon.png","./assets/assets/icon.87a75ef4a8197bee99ad45c99c4a108c.png","./assets/node_modules/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","./favicon-32.png","./favicon.ico","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./manifest.webmanifest","./metadata.json","./index.html"];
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
