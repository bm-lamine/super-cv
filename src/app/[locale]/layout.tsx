import { Geist_Mono, IBM_Plex_Sans } from "next/font/google"

import "@/assets/globals.css"
import { cn } from "@/shared/lib/utils"
import { IntlayerClientProvider, NextLayoutIntlayer } from "next-intlayer"
import { getHTMLTextDir } from "intlayer"
import { ThemeProvider } from "@/shared/components/theme-provider"

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const LocaleLayout: NextLayoutIntlayer = async ({ children, params }) => {
  const { locale } = await params

  return (
    <html lang={locale} dir={getHTMLTextDir(locale)} suppressHydrationWarning>
      <body className={cn(fontMono.variable, ibmPlexSans.variable)}>
        <IntlayerClientProvider locale={locale}>
          <ThemeProvider>{children}</ThemeProvider>
        </IntlayerClientProvider>
      </body>
    </html>
  )
}

export default LocaleLayout
