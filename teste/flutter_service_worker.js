'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"flutter_bootstrap.js": "2bcad8a961eb3e3635ff8355ccddc521",
"assets/NOTICES": "bdf6f0835d440139013f24501d6567b7",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor-Bold.ttf": "8fedcf7067a22a2a320214168689b05c",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor-Light.ttf": "f2dc1cd993671b155e3235044280ba47",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor-Duotone.ttf": "289829a2037c0748b477d343eebf8cf7",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor-Fill.ttf": "5d304fa130484129be6bf4b79a675638",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor.ttf": "003d691b53ee8fab57d5db497ddc54db",
"assets/packages/phosphor_flutter/lib/fonts/Phosphor-Thin.ttf": "f128e0009c7b98aba23cafe9c2a5eb06",
"assets/AssetManifest.bin": "0fdde91240639e51b902a031283354cd",
"assets/assets/config/game_config.json": "ee099cfb068a4513d1d163a86390bc2d",
"assets/assets/ranking/presidente_stf.webp": "aa5249d2eed21ee421405e39f654b9c0",
"assets/assets/ranking/vice_presidente.webp": "2e245360cc2ae437ae58a171df1dde2e",
"assets/assets/ranking/o_sistema.webp": "9938b71cbca3cf44775eb90dc31c9416",
"assets/assets/ranking/mao_invisivel.webp": "cb96e310a58379340af078b6286c6ad9",
"assets/assets/ranking/presidente_camara.webp": "4af42b7496010ae3e45d7218a5071960",
"assets/assets/ranking/ministro_stf.webp": "6ee6e3191f02b86d73a5758b3b5ced41",
"assets/assets/ranking/presidente_senado.webp": "671875f9597ccf136ebfe4c60b37648c",
"assets/assets/ranking/presidente.webp": "62e93ebc9f8330caaa599def3bad9785",
"assets/assets/brand/abertura.png": "49b37c267e875cfbdc9cb019f08644a3",
"assets/assets/brand/rei_lembrete.png": "440ae6332e1aabe4515337eb721c9c85",
"assets/assets/brand/icone_play_512.png": "c60146012b59e6502012354608c1aab1",
"assets/assets/legal/termos.md": "d8f77ccfb2148b1f8cdfd3fa6f6f7e34",
"assets/assets/legal/privacidade.md": "72d3ef30fa3794a46ea83ef932958fe6",
"assets/assets/avatar/scenes.json": "5fd696f02437bddafdb6e153c5618c00",
"assets/assets/avatar/manifest.json": "30058ca35683ba66f14cdda528b3e45e",
"assets/assets/avatar/colecoes.json": "452aa8dd7e7774a9308f2154a7dee5fb",
"assets/assets/avatar/props.json": "940a39ec8ae04d6fdb3f8ba0bc535b83",
"assets/assets/milestones/time_machine.webp": "8c3df58cc3e36e2a8f3488bf1fa64bbf",
"assets/assets/music/premium.ogg": "1cfaa76fd1cd6e34d0fb0406e9ca5222",
"assets/assets/music/ima.ogg": "286924aaed74b241c79b851777a5d4af",
"assets/assets/music/ambiente.ogg": "25f5554bfdb990e173b03c020d4bbeaf",
"assets/assets/store/em_alta.webp": "df47fc592568a363d5af1a4480d2a1a0",
"assets/assets/store/sem_anuncios.webp": "b1af0af5f006f973dd7257b311320a6a",
"assets/assets/store/colecao.webp": "375ac16d6987a18ae5c5336fa6d61849",
"assets/assets/store/moedas.webp": "3ca1c1cb646fa5b93d13efaab553c45f",
"assets/assets/fonts/OFL-Playfair.txt": "b1c322433789a92e0e60359dcbfb96e3",
"assets/assets/fonts/Nunito.ttf": "1f0e8654e8e57040425c8ce20b01af9f",
"assets/assets/fonts/AppIcons.ttf": "e02ae8d2e3625a2821997ae825cc0734",
"assets/assets/fonts/Fredoka.ttf": "7b33fede4d21474771941dee2680864c",
"assets/assets/fonts/PlayfairDisplay.ttf": "038aec929d8d05c5de0bb20e040f9973",
"assets/assets/fonts/OFL-Nunito.txt": "1be2e7edc99bc4a3d9d56d68c48b5f39",
"assets/assets/fonts/OFL-Fredoka.txt": "21f5400ba551814c8028ea26b498ef51",
"assets/assets/tictac/rosto_fala.svg": "df7d228fe771bbe538e9d876612f545b",
"assets/assets/tictac/busto.svg": "18ea6fdf0d05e9960cf76cb888f80433",
"assets/assets/tictac/busto_passaro.svg": "f3816014cdf0f5bd8619ca7c4eb1ed8b",
"assets/assets/tictac/corpo_fala.svg": "8d82f8a585b2ac53bb89cdfa1809517e",
"assets/assets/tictac/corpo.svg": "1746d38471615556204a2c8217ea2ed3",
"assets/assets/tictac/rosto.svg": "d90daae149677ce6cd7184f6bb42caca",
"assets/assets/tictac/corpo_passaro.svg": "113e313191ada99e11c2bcb1892a4f1c",
"assets/assets/tictac/busto_fala.svg": "8d9c133f493817ce97f9a05589d32056",
"assets/assets/questions/leves_b.json": "c6898d1e2f61fe628242fd00093ade4d",
"assets/assets/questions/paradas_b.json": "3167392ae5422c0d5ed11ac37d97d7a7",
"assets/assets/questions/temas_a.json": "919dcf524cda7f51dc72f7d96401ea93",
"assets/assets/questions/historia.json": "6ccc374a7b73b71f4970b2bb330c0187",
"assets/assets/questions/invest.json": "16994a7c6851ee0435982edb3465455c",
"assets/assets/questions/eras_b.json": "04febedb08e3c5baf522af165762b46e",
"assets/assets/questions/brasil.json": "32b1cb7eb1f60065815fe41670952cde",
"assets/assets/questions/paradas_e.json": "934259782ddb2b6fcc13f2811df4a930",
"assets/assets/questions/paradas_c.json": "9b59e48d66526b0f2f0af4fab3611287",
"assets/assets/questions/leves_f.json": "92e293d6ddf8c73c6a8fc1ecfd6e2cca",
"assets/assets/questions/basico.json": "148178c3ef18121e3ba828c65fd156e5",
"assets/assets/questions/politica.json": "a78bcf69522ac811db633c370c3cce2a",
"assets/assets/questions/comport.json": "6ad7e26aea4ab2fc021a8cb9181eb3c3",
"assets/assets/questions/temas_b.json": "28ba5096c893c8fbb9edcd6b7beb06a2",
"assets/assets/questions/leves_e.json": "714eb1ce2336642593024096aac908fb",
"assets/assets/questions/eras_a.json": "4cfed47ebba87526e6e7d3048e9d2974",
"assets/assets/questions/leves_a.json": "798165c4243456a119be5d021225bcc4",
"assets/assets/questions/paradas_f.json": "ecd453c3995defb2f53907a89dac2ecc",
"assets/assets/questions/mundo.json": "19b4eb14ec4765c23c4920a69f84d7b9",
"assets/assets/questions/empresas.json": "786e8f078c639feb4edd9c11ea3a589e",
"assets/assets/questions/paradas_a.json": "681382ed8989cb27a2aa327a83c119fe",
"assets/assets/questions/paradas_d.json": "eb2cae5d5757c911df35388758c01c60",
"assets/assets/questions/gente_br.json": "6753082171ec54a2f3c4cb85d9b22920",
"assets/assets/questions/leves_c.json": "910acc639a7eac7b01dc8528d1dffb5e",
"assets/assets/questions/paradas_g.json": "19879c36d3b19b9e2371188028537662",
"assets/assets/questions/leves_d.json": "444679555d61597e10b24c0e7561ff6a",
"assets/assets/sfx/carimbo.wav": "8b13a320b228b5eec9c93d92286994e5",
"assets/assets/sfx/zenOuro4.wav": "e682ea63ce028fc56e7d55006fba1ded",
"assets/assets/sfx/zenMarimba3.wav": "961d9a748ca0e2d36d0b0ea2205476cf",
"assets/assets/sfx/zenMarimba1.wav": "0f8152c3853d87af302557b800ed2fc4",
"assets/assets/sfx/zenSino4.wav": "2b3340d93c6395c980259c8eb81a537d",
"assets/assets/sfx/zenSino6.wav": "1d77425f750c7362b07eadfce34d9e68",
"assets/assets/sfx/zenSino3.wav": "76e63d0495602c5e458b39b42a537cda",
"assets/assets/sfx/roleta.wav": "8bba0076bccf921b48a64206f2249321",
"assets/assets/sfx/museu.ogg": "247e46aec5239ed63708690e41b465c2",
"assets/assets/sfx/tique.wav": "3d48c97e40e51f4594fe3c6163f09d4a",
"assets/assets/sfx/erro.wav": "733dbb8dc4903ef0ef39904d7ad91cd4",
"assets/assets/sfx/zenMarimba4.wav": "a23db83d766fedae8a13b19dc8625d85",
"assets/assets/sfx/formatura.ogg": "c9c2350b2493d3d3ec3e3cd7429d6e6c",
"assets/assets/sfx/tituloRanking.ogg": "37d4d6d5fa594e051806d5a56148deb3",
"assets/assets/sfx/viagemTempo.ogg": "435bb69208ddbaba6e27740d6e109318",
"assets/assets/sfx/zenSino0.wav": "8b8d23d4649e833826c488012977edf1",
"assets/assets/sfx/rotativa.wav": "eaf27d7fab1cf6880d1a697086519c44",
"assets/assets/sfx/zenConquista.wav": "394c3b63c25892c7cf14d0af84566530",
"assets/assets/sfx/toque.wav": "c2f05a64cd24d21c8e9d91df21afcfec",
"assets/assets/sfx/zenMarimba0.wav": "45bd2e1eccf55f00b4a6bc13731c8446",
"assets/assets/sfx/zenOuro6.wav": "9722981b87273246f4faa3da8547a418",
"assets/assets/sfx/acerto.wav": "0a7df3e6dd4daea7279cb2e38aaa2592",
"assets/assets/sfx/zenSino5.wav": "8efa0ff472696028703222b1f1eb963e",
"assets/assets/sfx/zenOps.wav": "e33450b8c776b37014adcd430e637a3e",
"assets/assets/sfx/zenOuro5.wav": "4da10670f2e7f33fca50326224fb0777",
"assets/assets/sfx/zenSino1.wav": "8b9d9261db2dc1db2bca508ab7a3f646",
"assets/assets/sfx/zenMarimba5.wav": "73d5a4e03e6f5e5479b622f4ad2a9916",
"assets/assets/sfx/zenOuro1.wav": "2317bcbe971bde9f517568042e9f2c46",
"assets/assets/sfx/divino.wav": "f211e0f5b3e0d65e9bd83548aabc8609",
"assets/assets/sfx/zenMarimba6.wav": "7663eea3cfb7cf898426fd3ba6f67378",
"assets/assets/sfx/zenOuro2.wav": "2efc3660e6f88bc02c8ab4a25b749696",
"assets/assets/sfx/zenOuro0.wav": "27e494a79a8ca475ce00640df6bfe273",
"assets/assets/sfx/zenOuro7.wav": "b7a843d4ee557b0d797ba6ac69ab60f3",
"assets/assets/sfx/vitoria.wav": "da7470dc4119ab77f6d3cedb3fbebbe0",
"assets/assets/sfx/zenSino7.wav": "30259e9a613bbbc0c15d9f01c702cded",
"assets/assets/sfx/moeda.wav": "d89dc87b8a5df551fdfcdc14e30aabc0",
"assets/assets/sfx/bau.wav": "7199f37f9cc5adfaaeeefcb980a0859c",
"assets/assets/sfx/zenMarimba7.wav": "8eb75e5d868c3493b95fbe2a05f7f939",
"assets/assets/sfx/zenSino2.wav": "88eb61948c0422b5eda2678cfd455fe4",
"assets/assets/sfx/zenOuro3.wav": "eddde442882a1cce09120219364d713f",
"assets/assets/sfx/promocao.wav": "0902621a0401c081c845e502272d7dfb",
"assets/assets/sfx/zenMarimba2.wav": "97ded4df2b29ae15e672176d8ae71268",
"assets/FontManifest.json": "945f3cf80abf17ae878d76ae2dc24a99",
"assets/fonts/MaterialIcons-Regular.otf": "3bd964c3b30398357ef81637ac1e17d8",
"assets/AssetManifest.bin.json": "f8686738029c31eaf14dd0af68ca852f",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"index.html": "07006b3bfbcaaca5fab3585d7dfdd3f2",
"/": "07006b3bfbcaaca5fab3585d7dfdd3f2",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"main.dart.js": "e62812aff9531d7864d8ec61c46aa8bb",
"manifest.json": "6feffa1d47a8281b71761db4841d88a7",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"version.json": "a7dde3d754af0e201bdab92ae89db5ee"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
