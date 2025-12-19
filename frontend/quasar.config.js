import { configure } from 'quasar/wrappers'

export default configure(() => ({
  boot: [],
  css: ['app.scss'],
  extras: ['roboto-font', 'material-icons'],
  build: {
    target: { browser: ['es2022'], node: 'node20' },
    vueRouterMode: 'hash',
    vitePlugins: [],
  },
  devServer: { open: true },
  framework: { config: {}, plugins: ['Notify'] },
  animations: [],
  ssr: { prodPort: 3000, middlewares: ['render'], pwa: false },
  pwa: { workboxMode: 'GenerateSW' },
  capacitor: { hideSplashscreen: true },
  electron: { preloadScripts: ['electron-preload'], inspectPort: 5858, bundler: 'packager', builder: { appId: 'proyectofindea-o' } },
  bex: { extraScripts: [] }
}))
