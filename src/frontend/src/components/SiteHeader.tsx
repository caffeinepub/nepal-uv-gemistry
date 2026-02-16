import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { BUSINESS } from '../content/business';
import LoginButton from './LoginButton';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserRole } from '../hooks/useQueries';

export default function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: userRole } = useGetCallerUserRole();
  const isAdmin = userRole === 'admin';

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/products', label: 'Products' },
    { path: '/gallery', label: 'Gallery' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  if (isAdmin) {
    navLinks.push({ path: '/admin', label: 'Admin' });
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo and Business Name */}
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img
            src="/assets/generated/nepal-uv-gemistry-logo.dim_512x512.png"
            alt={BUSINESS.name}
            className="h-12 w-12 object-contain"
          />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-foreground">{BUSINESS.name}</span>
            <span className="text-xs text-muted-foreground">{BUSINESS.location}</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              activeProps={{ className: 'text-foreground font-semibold' }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Contact Info & Login - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex flex-col items-end text-sm">
            <a href={`tel:${BUSINESS.phone}`} className="text-foreground hover:text-primary transition-colors">
              {BUSINESS.phone}
            </a>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="text-muted-foreground hover:text-primary transition-colors text-xs"
            >
              {BUSINESS.email}
            </a>
          </div>
          <LoginButton />
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-base font-medium text-foreground/80 hover:text-foreground transition-colors"
                activeProps={{ className: 'text-foreground font-semibold' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-border/40">
              <a href={`tel:${BUSINESS.phone}`} className="text-sm text-foreground hover:text-primary">
                {BUSINESS.phone}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="text-sm text-muted-foreground hover:text-primary">
                {BUSINESS.email}
              </a>
              <div className="pt-2">
                <LoginButton />
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
