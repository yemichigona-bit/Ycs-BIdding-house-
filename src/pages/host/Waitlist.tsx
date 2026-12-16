import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Mail,
  LogOut,
  Copy,
  Check,
  ExternalLink,
  Inbox,
  FileCode,
} from 'lucide-react';

// The waitlist form posts sign-ups to this Formspree form (see src/pages/Waitlist.tsx).
const FORMSPREE_FORM_ID = 'xwvnblla';
const FORMSPREE_INBOX_URL = `https://formspree.io/forms/${FORMSPREE_FORM_ID}/submissions`;
const WAITLIST_CODE_URL =
  'https://github.com/yemichigona-bit/Ycs-BIdding-house-/blob/main/src/pages/Waitlist.tsx';

export function HostWaitlist() {
  const { user, logout } = useAuth();
  const [copied, setCopied] = useState(false);
  const waitlistUrl = `${window.location.origin}/waitlist`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(waitlistUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. non-HTTPS); the link is still shown for manual copying.
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white border-r z-50 hidden lg:block">
        <div className="p-4 border-b">
          <Link to="/marketplace" className="flex items-start gap-2">
            <ShoppingBag className="w-6 h-6 text-blue-600 mt-1" />
            <div className="leading-tight">
              <span className="text-xl font-semibold block">YC’s Finest</span>
              <span className="text-xs text-gray-500 block">Jug, jug and JUG some more</span>
            </div>
          </Link>
        </div>

        <nav className="p-4 space-y-1">
          <Link to="/host/dashboard" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </Link>
          <Link to="/host/listings" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
            <Package className="w-5 h-5" />
            <span>Listings</span>
          </Link>
          <Link to="/host/orders" className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg">
            <ShoppingBag className="w-5 h-5" />
            <span>Orders</span>
          </Link>
          <Link to="/host/waitlist" className="flex items-center gap-3 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg">
            <Mail className="w-5 h-5" />
            <span className="font-medium">Waitlist</span>
          </Link>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="font-medium text-blue-600">{user?.name.charAt(0)}</span>
            </div>
            <div>
              <p className="font-medium text-sm">{user?.name}</p>
              <p className="text-xs text-gray-500">Host Account</p>
            </div>
          </div>
          <button
            onClick={() => logout()}
            className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg w-full"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="lg:hidden bg-white border-b sticky top-0 z-40">
        <div className="flex items-center justify-between p-4">
          <Link to="/host/dashboard" className="flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-blue-600" />
            <span className="font-semibold">Waitlist</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link to="/host/listings" className="p-2 hover:bg-gray-100 rounded-lg">
              <Package className="w-5 h-5" />
            </Link>
            <Link to="/host/orders" className="p-2 hover:bg-gray-100 rounded-lg">
              <ShoppingBag className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main content */}
      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold">Waitlist</h1>
            <p className="text-gray-500">Share your waitlist page and see who has signed up.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Actions */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg border">
                <h2 className="font-semibold mb-2">Shareable link</h2>
                <p className="text-sm text-gray-500 mb-3">Send this to people you want on the list.</p>
                <div className="flex items-center gap-2">
                  <input
                    readOnly
                    value={waitlistUrl}
                    onFocus={(e) => e.target.select()}
                    className="flex-1 min-w-0 px-3 py-2 text-sm border rounded-lg bg-gray-50"
                  />
                  <button
                    onClick={copyLink}
                    className="p-2 border rounded-lg hover:bg-gray-50"
                    aria-label="Copy waitlist link"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                <a
                  href="/waitlist"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm text-blue-600 hover:underline"
                >
                  Open waitlist page <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="bg-white p-6 rounded-lg border">
                <h2 className="font-semibold mb-2">Sign-ups</h2>
                <p className="text-sm text-gray-500 mb-3">
                  Emails go to your Formspree account. Log in there to see and export them.
                </p>
                <a
                  href={FORMSPREE_INBOX_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                >
                  <Inbox className="w-4 h-4" />
                  Open Formspree inbox
                </a>
              </div>

              <div className="bg-white p-6 rounded-lg border">
                <h2 className="font-semibold mb-2">Edit the template</h2>
                <p className="text-sm text-gray-500 mb-3">
                  The waitlist screen's code lives in <code className="text-xs bg-gray-100 px-1 rounded">src/pages/Waitlist.tsx</code>.
                </p>
                <a
                  href={WAITLIST_CODE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline"
                >
                  <FileCode className="w-4 h-4" /> View code on GitHub
                </a>
              </div>
            </div>

            {/* Live preview */}
            <div className="lg:col-span-2 bg-white rounded-lg border overflow-hidden">
              <div className="px-4 py-3 border-b flex items-center justify-between">
                <h2 className="font-semibold">Live preview</h2>
                <span className="text-xs text-gray-500">What visitors see</span>
              </div>
              <iframe
                src="/waitlist"
                title="Waitlist preview"
                className="w-full h-[560px] bg-black"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
