// Offline support for every EagleHunt page. Bump VERSION whenever you deploy changed files.
// Then run `node tools/stamp.js`: it writes the list of files with their fingerprints.
const VERSION = 'eaglehunt-v50';
// <files> written by tools/stamp.js, do not edit
const FILES = {
  "index.html": '0e0838c26ed56591',
  "manifest.webmanifest": 'c30e5c8316992ee9',
  "courses/registry.js": '0e95789b51de697d',
  "core/style.css": 'c7fd4df1e2ab7a8e',
  "core/sync.js": '3242806fe9764230',
  "core/push.js": '115fccb258cb7d47',
  "core/review.js": '187f409d6cab0695',
  "core/fonts/fonts.css": '9f99a21853c9fdfc',
  "core/fonts/atkinson-hyperlegible-latin-400-normal.woff2": 'd64ba838ef5472bb',
  "core/fonts/atkinson-hyperlegible-latin-700-normal.woff2": '140e2bd25a7315c8',
  "core/fonts/jetbrains-mono-latin-400-normal.woff2": '14425ba9c695763c',
  "core/fonts/jetbrains-mono-latin-600-normal.woff2": '400c6bfda18d5d14',
  "core/icons/apple-touch-icon.png": 'bd4e15e20a7d2461',
  "core/icons/favicon-32.png": '451649d85db4a339',
  "core/icons/icon-192.png": 'b3db82fd869dc833',
  "core/icons/icon-512.png": 'be6145a7326e812f',
  "courses/dsa/index.html": '272028636680f21a',
  "courses/dsa/js/data.js": '480422b6c319f78d',
  "courses/dsa/js/engine.js": 'aa2e3bef69ce04f0',
  "courses/dsa/js/algos.js": '79115e2bf9633898',
  "courses/dsa/js/examples.js": 'eb73473e9e214150',
  "courses/dsa/js/labs.js": '9e319de0f80b5e79',
  "courses/dsa/js/lesson.js": '676d14079eeaab1e',
  "courses/dsa/js/runner.js": 'be105a83c54a1811',
  "courses/dsa/js/lessons/index.js": 'b2013c78611c4c9a',
  "courses/dsa/js/lessons/arrays-1.js": 'dad0ed77e2f931fd',
  "courses/dsa/js/lessons/arrays-1b.js": '39cbbf4675030a0d',
  "courses/dsa/js/lessons/arrays-1c.js": 'b9d798fbd2c0e6eb',
  "courses/dsa/js/lessons/arrays-2.js": 'e5746ac9866bc958',
  "courses/dsa/js/lessons/arrays-3.js": '9b2d0a2289c1de39',
  "courses/dsa/js/lessons/bs-1.js": '897fcf9f6bbc301a',
  "courses/dsa/js/lessons/bs-2.js": '6ea5ea90d3fef5b4',
  "courses/dsa/js/lessons/bs-2b.js": '9ba25b660360992b',
  "courses/dsa/js/lessons/bt-1.js": '114b2aceed4df656',
  "courses/dsa/js/lessons/bt-2.js": '3a0a1b27a9750357',
  "courses/dsa/js/lessons/graph-1.js": 'ad573ed9a6fa1e51',
  "courses/dsa/js/lessons/graph-3.js": '59b1265407d46aa3',
  "courses/dsa/js/lessons/hash-1.js": '28e47a068358d4e8',
  "courses/dsa/js/lessons/hash-1b.js": '4a5055b8329d579f',
  "courses/dsa/js/lessons/hash-2.js": '9c78acb5a82870d3',
  "courses/dsa/js/lessons/heap-1.js": 'be21dd7ae674d9fa',
  "courses/dsa/js/lessons/heap-1b.js": '142c77d94479e7e2',
  "courses/dsa/js/lessons/heap-2.js": '6a6f2a20af98de06',
  "courses/dsa/js/lessons/intervals-1.js": '330e6f792d82e700',
  "courses/dsa/js/lessons/intervals-2.js": 'f984bfd835e59956',
  "courses/dsa/js/lessons/ll-1.js": '864e2c2b8974f648',
  "courses/dsa/js/lessons/ll-2.js": 'bb25f6c7d92ce33b',
  "courses/dsa/js/lessons/ll-3.js": 'e519843479df9d70',
  "courses/dsa/js/lessons/prefix-1.js": 'c2e5a9326e34155a',
  "courses/dsa/js/lessons/prefix-2.js": '67157610ca46964f',
  "courses/dsa/js/lessons/sort-1.js": 'cf9e6589c97c6d11',
  "courses/dsa/js/lessons/stack-1.js": '5eff08a065849afd',
  "courses/dsa/js/lessons/stack-2.js": '7f0c082e49b921ee',
  "courses/dsa/js/lessons/stack-3.js": '05ec92bef01be013',
  "courses/dsa/js/lessons/sw-1.js": '5b4ae7c23e4d3fec',
  "courses/dsa/js/lessons/sw-2.js": '7917b94d6b8d2954',
  "courses/dsa/js/lessons/sw-3.js": '68deec6a3ea049d8',
  "courses/dsa/js/lessons/tp-1.js": 'c90014f6b4993bb6',
  "courses/dsa/js/lessons/tp-1b.js": '32ebd157f63da463',
  "courses/dsa/js/lessons/tp-2.js": '941c11884b9f6d9e',
  "courses/dsa/js/lessons/tp-3.js": '90cdde7d0bb19851',
  "courses/dsa/js/lessons/tp-4.js": '7bcbc0e274033b79',
  "courses/dsa/js/lessons/tree-1.js": 'a822ddcc0b36887e',
  "courses/dsa/js/lessons/tree-2.js": '65a9f2bdb6782ab7',
  "courses/dsa/js/lessons/tree-3.js": '9611930d89cdd210',
  "courses/dsa/js/lessons/tree-4.js": 'fad90c2928b42d61',
  "courses/dsa/js/lessons/tree-5.js": '82eef2082985cb58',
  "courses/dsa/js/lessons/tree-6.js": '04af54405963f5a6',
  "courses/dsa/js/lessons/trie-1.js": '7d78341105d0b6a4',
  "courses/dsa/js/problems/arrays-1.js": 'b993630c4119f4dc',
  "courses/dsa/js/problems/arrays-2.js": 'ecb8795be5c88578',
  "courses/dsa/js/problems/arrays-3.js": '8b61b238cf2e50b6',
  "courses/dsa/js/problems/bs-1.js": '5ec57068d7c0f877',
  "courses/dsa/js/problems/bs-2.js": 'ba3181e7120b01fc',
  "courses/dsa/js/problems/bt-1.js": 'd7c8d1046d52b9bd',
  "courses/dsa/js/problems/bt-2.js": '689f7001451b16b7',
  "courses/dsa/js/problems/dp-1.js": '31b300c2c0c66461',
  "courses/dsa/js/problems/dp-2.js": 'ca89b43c4b2f8125',
  "courses/dsa/js/problems/dp-3.js": 'ba9784e6c58982fb',
  "courses/dsa/js/problems/dp-4.js": 'de58046b3aa925d3',
  "courses/dsa/js/problems/dp-5.js": '094974925e7be749',
  "courses/dsa/js/problems/dp-6.js": '98d54382d2884c11',
  "courses/dsa/js/problems/graph-1.js": '76642419d0a355c7',
  "courses/dsa/js/problems/graph-2.js": '6940f819b179aad2',
  "courses/dsa/js/problems/graph-3.js": 'a8d8cc84d2205a3a',
  "courses/dsa/js/problems/graph-4.js": '7e6c22c823e79308',
  "courses/dsa/js/problems/graph-5.js": '027dc2a0da35ef24',
  "courses/dsa/js/problems/greedy-1.js": 'fba0abab3a03bf86',
  "courses/dsa/js/problems/greedy-2.js": '5d20c0ba5b15d7ce',
  "courses/dsa/js/problems/hash-1.js": 'fb7e4be9591274dd',
  "courses/dsa/js/problems/hash-2.js": '85676a93431fb78f',
  "courses/dsa/js/problems/heap-1.js": 'e5d2ea32fc416e87',
  "courses/dsa/js/problems/heap-2.js": 'fdd4153e97ace95b',
  "courses/dsa/js/problems/intervals-1.js": '7e47614c4ea82ff4',
  "courses/dsa/js/problems/intervals-2.js": 'c56aa48941e63bdf',
  "courses/dsa/js/problems/ll-1.js": 'ec3f30bbc82ad382',
  "courses/dsa/js/problems/ll-2.js": '71977d2ab360d38b',
  "courses/dsa/js/problems/ll-3.js": '54dbf3a318383607',
  "courses/dsa/js/problems/math-1.js": '1f04b405f6ee53bf',
  "courses/dsa/js/problems/math-2.js": 'ef91f8dcd699a1ed',
  "courses/dsa/js/problems/math-3.js": 'ff23da67f9bdd273',
  "courses/dsa/js/problems/new-1.js": 'f3057e2683cc412f',
  "courses/dsa/js/problems/new-2.js": 'f06dae1f02b8c271',
  "courses/dsa/js/problems/prefix-1.js": '0d9f0daa49a7ade6',
  "courses/dsa/js/problems/prefix-2.js": '7d4452abdeb6b5b5',
  "courses/dsa/js/problems/sort-1.js": '78d9eddbfaacbd8d',
  "courses/dsa/js/problems/stack-1.js": '9f5f10ac7fbab377',
  "courses/dsa/js/problems/stack-2.js": 'bc26791b6f156f00',
  "courses/dsa/js/problems/stack-3.js": 'd1be7ff64e72255c',
  "courses/dsa/js/problems/sw-1.js": 'd36836ec2942df0d',
  "courses/dsa/js/problems/sw-2.js": '41b9037e13e8bb6a',
  "courses/dsa/js/problems/sw-3.js": '80b52c5af0f5b787',
  "courses/dsa/js/problems/tp-1.js": 'dd633d2f26bfdb89',
  "courses/dsa/js/problems/tp-2.js": '74adc00d5a796faa',
  "courses/dsa/js/problems/tp-3.js": '8a2eecf25cd57b9e',
  "courses/dsa/js/problems/tp-4.js": '2ccab4ee8533c599',
  "courses/dsa/js/problems/tree-1.js": '096df2572bd44e08',
  "courses/dsa/js/problems/tree-2.js": '171dfdf94029d1a6',
  "courses/dsa/js/problems/tree-3.js": 'a805d396ff8593d3',
  "courses/dsa/js/problems/tree-4.js": 'cd33de0f05a55efe',
  "courses/dsa/js/problems/tree-5.js": '6cea5b59d3a195e3',
  "courses/dsa/js/problems/tree-6.js": 'b401dff1a183f86f',
  "courses/dsa/js/problems/trie-1.js": '45b5cea973b10850',
  "courses/dsa/js/think/arrays-1.js": '1f6f91712424e39e',
  "courses/dsa/js/think/arrays-2.js": 'eb92f336dacb3478',
  "courses/dsa/js/think/arrays-3.js": '1c1c20169e5601ae',
  "courses/dsa/js/think/bs-1.js": 'e4297baea6919efc',
  "courses/dsa/js/think/bs-2.js": '24c6352d376c3fc8',
  "courses/dsa/js/think/bt-1.js": '3a6e9fe331a943af',
  "courses/dsa/js/think/bt-2.js": '019ca058553965a4',
  "courses/dsa/js/think/dp-1.js": '533e775300d3b807',
  "courses/dsa/js/think/dp-2.js": 'fee82915872ac5a1',
  "courses/dsa/js/think/dp-3.js": 'd481c98a3df54776',
  "courses/dsa/js/think/dp-4.js": '28fe7be3b0c8d765',
  "courses/dsa/js/think/dp-5.js": 'c928e42c5dbc6db6',
  "courses/dsa/js/think/dp-6.js": '5d5fa8399fb19ab8',
  "courses/dsa/js/think/graph-1.js": 'd16a987df532f2cb',
  "courses/dsa/js/think/graph-2.js": 'fe54562bfcb6fd27',
  "courses/dsa/js/think/graph-3.js": '013c1ae896be88a8',
  "courses/dsa/js/think/graph-4.js": '622edeec65d72546',
  "courses/dsa/js/think/graph-5.js": '5e51ad91591a0af0',
  "courses/dsa/js/think/greedy-1.js": '069e641665f7c475',
  "courses/dsa/js/think/greedy-2.js": 'ab857b8933a62290',
  "courses/dsa/js/think/hash-1.js": 'cef5f5325a267551',
  "courses/dsa/js/think/hash-2.js": '370b5a7d411f28a8',
  "courses/dsa/js/think/heap-1.js": '2515c7daef86f814',
  "courses/dsa/js/think/heap-2.js": '983f1a013ef669bf',
  "courses/dsa/js/think/intervals-1.js": 'e186ea6244dc9a1c',
  "courses/dsa/js/think/intervals-2.js": '1339198a51751bb3',
  "courses/dsa/js/think/ll-1.js": 'dfc192177d634352',
  "courses/dsa/js/think/ll-2.js": '056063af1f6b308b',
  "courses/dsa/js/think/ll-3.js": '8e68af0b23e2e337',
  "courses/dsa/js/think/math-1.js": '630e6a84f9e52c52',
  "courses/dsa/js/think/math-2.js": 'ed8430b1f2ef2415',
  "courses/dsa/js/think/math-3.js": 'f432eb1ea131ba89',
  "courses/dsa/js/think/new-1.js": '1e1878d52fd75d4b',
  "courses/dsa/js/think/new-2.js": '2562a54bdf5aa324',
  "courses/dsa/js/think/prefix-1.js": '95758892b802d862',
  "courses/dsa/js/think/prefix-2.js": '7e241dc6ce6c3795',
  "courses/dsa/js/think/sort-1.js": '3c00e83dee29c535',
  "courses/dsa/js/think/stack-1.js": 'a03680ea1992652d',
  "courses/dsa/js/think/stack-2.js": '84818f2557c1100c',
  "courses/dsa/js/think/stack-3.js": 'b31346db141692cd',
  "courses/dsa/js/think/sw-1.js": '470018ead42013c4',
  "courses/dsa/js/think/sw-2.js": '524f78326d11b022',
  "courses/dsa/js/think/sw-3.js": '0c162f20c384d213',
  "courses/dsa/js/think/tp-1.js": '6ace7e75e4b06e7d',
  "courses/dsa/js/think/tp-2.js": '0c0e062d4731866d',
  "courses/dsa/js/think/tp-3.js": '7c3f892ed5b47118',
  "courses/dsa/js/think/tp-4.js": '060a5292ef887ba3',
  "courses/dsa/js/think/tree-1.js": 'd1bf500fa233b225',
  "courses/dsa/js/think/tree-2.js": '464d2d2af5e715c6',
  "courses/dsa/js/think/tree-3.js": '46edce41aa722281',
  "courses/dsa/js/think/tree-4.js": '10047387bea93a3c',
  "courses/dsa/js/think/tree-5.js": '3eaa5c18a82c3d73',
  "courses/dsa/js/think/tree-6.js": '5d565f87b525eb4f',
  "courses/dsa/js/think/trie-1.js": '7a975c761fe3141a',
  "courses/dsa/labs/arrays.html": 'e51ee1aeaf1e9aaf',
  "courses/dsa/labs/backtracking.html": '958b228763aac8f9',
  "courses/dsa/labs/binary-search.html": 'cbe0eb3ecfc81e09',
  "courses/dsa/labs/bits-math.html": '964430538dcb6e1f',
  "courses/dsa/labs/dp.html": '998e212607875bd5',
  "courses/dsa/labs/graphs.html": '2820a25c6e33bff3',
  "courses/dsa/labs/greedy.html": '3c07f326e5a04683',
  "courses/dsa/labs/hash.html": 'f6e841659400d7e9',
  "courses/dsa/labs/heaps.html": '3cd1d771fe189295',
  "courses/dsa/labs/intervals.html": 'e0608152cd661605',
  "courses/dsa/labs/linked-lists.html": '8b89ae9765b164af',
  "courses/dsa/labs/prefix-sums.html": '2f86276fa7fdaf92',
  "courses/dsa/labs/sliding-window.html": '01765ceb41377f93',
  "courses/dsa/labs/sort.html": 'a304f0c73a2185cc',
  "courses/dsa/labs/stack.html": '44550cb6ae5c13e9',
  "courses/dsa/labs/trees.html": 'f7e863b8fbdf3b79',
  "courses/dsa/labs/tries.html": 'd4cb33d11dd7eca5',
  "courses/dsa/labs/two-pointers.html": 'a7cc25769f31f16c',
  "courses/python/index.html": 'ced8ef91752059a7',
  "courses/python/js/data.js": '09bca9c3c82fbb30',
  "courses/python/js/md.js": 'bb8980b3f19a9c16',
  "courses/python/notes/01-setup-and-environment.md": 'f79f1257a73f1f8f',
  "courses/python/notes/02-core-syntax.md": '5dd1124b55ae8a29',
  "courses/python/notes/02-python-fundamentals.md": 'e91cea2273fc7454',
  "courses/python/notes/03-data-structures-deep-dive.md": '474d2472a7256334',
  "courses/python/notes/03-data-structures.md": '94840ff08b717c3b',
  "courses/python/notes/04-functions-decorators.md": '05a15e209512cf73',
  "courses/python/notes/04-numpy-essentials.md": 'dfc5d98ba2f351fc',
  "courses/python/notes/05-oop-python.md": '750bcd1816251c6a',
  "courses/python/notes/05-pandas-data-manipulation.md": '0c25277789b89593',
  "courses/python/notes/06-error-handling.md": '8ecd9238675f1e2f',
  "courses/python/notes/06-python-for-ai-concepts.md": '66d52c824c95e3a0',
  "courses/python/notes/07-ecosystem-tools.md": '0b7769e02be541bb',
  "courses/python/notes/07-pytorch-basics.md": '6d6eb30ded89ab02',
  "courses/python/notes/08-async-programming.md": '3ac3a8ea6f87aee1',
  "courses/python/notes/08-complete-ai-project.md": 'eef3498ef5dd00ad',
  "courses/python/notes/09-fastapi-web.md": '20a45717a0665d59',
  "courses/python/notes/10-apis-http.md": 'be6b1445fc81d7c1',
  "courses/python/notes/11-ai-ml-llms.md": '9bc31bb6d1130163',
  "courses/python/notes/12-data-pandas.md": '3359325f08b27df5',
  "courses/python/notes/13-best-practices.md": 'b1e8564ca8f0c124',
  "courses/python/notes/14-final-projects.md": '4f5a61246db56cda',
  "courses/english/index.html": '137a35115a13ba97',
  "courses/english/js/engine.js": 'a677fa5ca92acabc',
  "courses/english/js/plan.js": 'cd6010a701c4ad10',
  "courses/english/js/audio.js": '3843d78e0fc16a81',
  "courses/english/js/anim.js": '3aabfa1d5ecd4220',
  "courses/english/js/app.js": 'ccc7ef441b004afe',
  "courses/english/js/diag.js": '2f68cee9290642fb',
  "courses/english/js/grammar.js": '716a1794e84784c4',
  "courses/english/js/vocab.js": '3b04a7679a0c6621',
  "courses/english/js/lists.js": 'c742c14edbb9af6c',
  "courses/english/js/passages.js": 'd58899b20c2c7b75',
  "courses/english/js/books.js": 'db7aba0abada2a71',
  "courses/english/js/acts.js": 'b9ca39f71f4642a6',
  "courses/english/js/acts-life.js": '7cca9d098ed1665a',
  "courses/english/js/acts-calls.js": '49248d439f3c8e32',
  "courses/english/js/acts-work.js": 'ba5d1f8280abff0b',
  "courses/english/js/acts-story.js": '1a9f9d3b785e9c95',
  "courses/english/js/acts-interview.js": '983ec76f19e160ba',
  "courses/english/js/acts-list.js": '29bcc87f294c5311',
  "courses/english/js/timelines.js": 'dd3fcaed587ad677',
  "courses/english/js/confidence.js": 'a08b3db2f405d08d',
  "courses/english/css/confidence.css": '728fd87524ec1761',
  "courses/english/css/words.css": '4dbe8c43784aee83',
  "courses/english/js/weeks/w01.js": 'e4bd1c760d587da6',
  "courses/english/js/weeks/w02.js": 'a47f2ff1f19f9182',
  "courses/english/js/weeks/w03.js": '6dfaa6a38d22464e',
  "courses/english/js/weeks/w04.js": '64a2947ef6bea2c5',
  "courses/english/js/weeks/w05.js": 'c68325a0e04e3a49',
  "courses/english/js/weeks/w06.js": 'e1fffda2f5b7fb56',
  "courses/english/js/weeks/w07.js": '14d5891d82c6eef3',
  "courses/english/js/weeks/w08.js": '9a081c9c13681c3b',
  "courses/english/js/weeks/w09.js": 'cb51edafa9c5f0e9',
  "courses/english/js/weeks/w10.js": '9dc3bbefb949d57f',
  "courses/english/js/weeks/w11.js": 'a7e87faf7663ae7c',
  "courses/english/js/weeks/w12.js": '01f131675e23526f',
  "courses/english/js/weeks/w13.js": '597a6c296f1e8095',
  "courses/english/js/weeks/w14.js": '6b07588bfe8f6e13',
  "courses/english/js/weeks/w15.js": '08deec3bee2a3cda',
  "courses/english/js/weeks/w16.js": '943189aed02679f0',
  "courses/english/js/weeks/w17.js": 'd4f5007eca666a63',
  "courses/english/js/weeks/w18.js": '000b92ef69b42e8c',
  "courses/english/js/weeks/w19.js": 'e4a7ad34c8961a19',
  "courses/english/js/weeks/w20.js": '66a8ae7548098b59',
  "courses/english/js/weeks/w21.js": '63f578e417e2d576',
  "courses/english/js/weeks/w22.js": '5ea7f0829554bee0',
  "courses/english/js/weeks/w23.js": 'a95dcb6cd15e32b2',
  "courses/english/js/weeks/w24.js": 'f400d9f81733f653',
};
// </files>
// Some hosts (Cloudflare among them) redirect /x/index.html to /x/. Browsers refuse a redirected
// response as the answer to a page load, so store and serve a plain copy instead.
const plain = res => res.redirected
  ? res.blob().then(b => new Response(b, { status: res.status, statusText: res.statusText, headers: res.headers }))
  : res;
// Right after a publish the server may still send an old file for a short time. So every file is compared with its
// fingerprint, and asked for again a few times. If one stays old, nothing changes: the last complete version goes on
// working, and the browser tries again at the next visit.
const wait = ms => new Promise(r => setTimeout(r, ms));
const print = async res => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await res.arrayBuffer()))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
async function take(f) {
  for (let i = 0; ; i++) {
    const res = await fetch(f, { cache: 'reload' }).then(plain).catch(() => null);
    if (res && res.ok && await print(res.clone()) === FILES[f]) return res;
    if (i === 4) throw new TypeError('sw: ' + f + (res ? res.ok ? ' is not the new version yet' : ' returned ' + res.status : ' could not be loaded'));
    await wait(3000 * (i + 1));
  }
}
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const got = await Promise.all(Object.keys(FILES).map(async f => [f, await take(f)]));   // first all files, then save
    const c = await caches.open(VERSION);
    for (const [f, res] of got) {
      if (/(^|\/)index\.html$/.test(f)) await c.put(f.replace(/index\.html$/, '') || './', res.clone());
      await c.put(f, res);
    }
    await self.skipWaiting();
  })());
});
// 'eh-data' holds content that came from the database (the words): it must outlive a new version.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'eh-data').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Serve from the cache first (instant and offline). A cached file is never replaced alone: a new version comes as a whole.
self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // The API is never cached: sync must always see the server.
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith(new URL('api/', self.registration.scope).pathname)) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    return hit || plain(await fetch(req));
  }));
});
// The daily reminder (api/app.mjs sendReminders). Tapping it opens the course's Today page.
self.addEventListener('push', e => {
  let m = {};
  try { m = e.data ? e.data.json() : {}; } catch (err) { m = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(m.title || 'EagleHunt', {
    body: m.body || '', icon: 'core/icons/icon-192.png', badge: 'core/icons/icon-192.png', tag: 'eh-daily', data: { url: m.url || '' },
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || '', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(wins => {
    const w = wins.find(x => x.url.startsWith(self.registration.scope) && 'focus' in x);
    return w ? w.navigate(url).then(x => (x || w).focus()) : self.clients.openWindow(url);
  }));
});
