"use client"

import Link from "next/link"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"

function Navbar() {
  const navItems = [
    { name: "Markets", href: "/" },
    { name: "Charts", href: "/" },
    { name: "Trading", href: "/" },
    { name: "About", href: "/about" },
    { name: "Support", href: "/support" },
  ]

  return (
    <NavigationMenu className="w-full">
      <NavigationMenuList className="flex flex-row gap-10 max-lg:flex-col max-lg:items-start max-lg:gap-4">
        {navItems.map(item => (
          <NavigationMenuItem key={item.name}>
            <Link href={item.href} passHref legacyBehavior>
              <NavigationMenuLink className="text-sm font-medium text-black transition-colors hover:text-blue-600">
                {item.name}
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}

export default Navbar
