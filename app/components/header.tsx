"use client";

import React, { useState } from 'react';
import Container from './container';
import Link from 'next/link';
import Button from './ui/button';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { title: 'Product', href: '/product' },
    { title: 'Resources', href: '/resources' },
    { title: 'Customers', href: '/customers' },
    { title: 'Pricing', href: '/pricing' },
    { title: 'Now', href: '/now' },
    { title: 'Contact', href: '/contact' },
  ];

  return (
    <header className="bg-background/80 fixed z-50 w-full border-b border-neutral-800 p-5 backdrop-blur-3xl">
      <Container className="flex items-center justify-between">
        <Link href="/" onClick={() => setIsMenuOpen(false)}>
          <h1 className="flex items-center gap-2">
            <div className="size-6 rounded-full bg-white" />
            <span className="text-xl font-medium">Linear</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center">
          <ul className="flex items-center">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>
                  <Button variant={'secondary'}>{link.title}</Button>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mx-3 h-4 w-px bg-neutral-800" />

          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant={'secondary'}>Log in</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign up</Button>
            </Link>
          </div>
        </nav>

        {/* Mobile/Tablet Controls */}
        <div className="flex items-center gap-4 lg:hidden">
          <Link href="/signup">
            <Button size="sm" className="hidden sm:inline-flex">Sign up</Button>
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-zinc-400 hover:text-white focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {/* Mobile/Tablet Menu Dropdown */}
      {isMenuOpen && (
        <div className="absolute inset-x-0 top-full z-40 border-b border-neutral-800 bg-background/95 backdrop-blur-lg lg:hidden">
          <nav className="px-6 py-6 border-t border-neutral-800/50">
            <ul className="flex flex-col gap-4">
              {links.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-sm text-zinc-300 hover:text-white transition-colors py-1"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
              <div className="h-px bg-neutral-800 my-2" />
              <li className="flex items-center gap-3">
                <Link href="/login" className="flex-1" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="secondary" className="w-full justify-center py-2 text-xs">
                    Log in
                  </Button>
                </Link>
                <Link href="/signup" className="flex-1" onClick={() => setIsMenuOpen(false)}>
                  <Button className="w-full justify-center py-2 text-xs">
                    Sign up
                  </Button>
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;

