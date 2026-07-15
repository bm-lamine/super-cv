"use client"

import { checkIsExternalLink } from "@/shared/lib/check-is-external-link"
import { getLocalizedUrl } from "intlayer"
import { useLocale } from "next-intlayer"
import NextLink, { type LinkProps as NextLinkProps } from "next/link"
import type { FC, PropsWithChildren } from "react"

/**
 * A custom Link component that adapts the href attribute based on the current locale.
 * For internal links, it uses `getLocalizedUrl` to prefix the URL with the locale (e.g., /fr/about).
 * This ensures that navigation stays within the same locale context.
 */
export const Link: FC<PropsWithChildren<NextLinkProps>> = ({
  href,
  children,
  ...props
}) => {
  const { locale } = useLocale()
  const isExternalLink = checkIsExternalLink(href.toString())

  // If the link is internal and a valid href is provided, get the localized URL.
  const hrefI18n: NextLinkProps["href"] =
    href && !isExternalLink ? getLocalizedUrl(href.toString(), locale) : href

  return (
    <NextLink href={hrefI18n} {...props}>
      {children}
    </NextLink>
  )
}
