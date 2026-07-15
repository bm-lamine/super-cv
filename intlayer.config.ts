import { IntlayerConfig, Locales } from "intlayer"

const config = {
  internationalization: {
    defaultLocale: Locales.ENGLISH,
    locales: [Locales.ENGLISH, Locales.ARABIC],
  },

  dictionary: {
    importMode: "dynamic",
  },

  editor: {
    enabled: false,
    applicationURL: "http://localhost:3000",
  },
} satisfies IntlayerConfig

export default config
