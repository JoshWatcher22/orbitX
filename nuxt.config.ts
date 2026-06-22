// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],

  // Server + client config.
  //  - web3formsKey is PRIVATE (server only). Set WEB3FORMS_ACCESS_KEY in your
  //    .env to actually deliver order emails (see .env.example / README).
  //  - the `public` block is exposed to the browser so the buy page can show
  //    the live share price and the broker contact email.
  runtimeConfig: {
    public: {
      // Estimated SpaceX secondary-market price per share (USD). Edit freely.
      sharePrice: Number(process.env.NUXT_PUBLIC_SHARE_PRICE || 212),
      // Inbox that receives investment orders (must own the Web3Forms key).
      orderEmail: process.env.NUXT_PUBLIC_ORDER_EMAIL || 'chrismiracle911@gmail.com',
      // Web3Forms access key. It is SAFE to expose publicly — Web3Forms keys are
      // meant to live in client-side HTML, and the free plan ONLY accepts
      // submissions from the browser (server-side calls return 403). So the
      // email is delivered from the client; the server just crafts the payload.
      web3formsKey: process.env.WEB3FORMS_ACCESS_KEY || '',
      brand: 'OrbitX'
    }
  },

  app: {
    head: {
      title: 'OrbitX — Own a piece of SpaceX',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'OrbitX is the simplest way to buy SpaceX stock. SpaceX went public in June 2026 — pick an amount, pay by bank transfer or USDT, and we secure the shares in your name as your broker.'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap'
        }
      ]
    }
  }
})
