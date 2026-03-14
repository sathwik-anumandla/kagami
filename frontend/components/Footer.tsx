"use client"

import Link from "next/link"
import ThemeToggle from "./theme-toggle"

export default function Footer() {
  return (
    <footer className="mt-16 pt-8 border-t flex justify-between items-center">

      <Link href="/archive" className="text-sm text-muted-foreground hover:underline">
        Archive
      </Link>

      <ThemeToggle />

    </footer>
  )
}