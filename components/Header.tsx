"use client";

import { SignInButton, UserButton } from "@clerk/nextjs";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";

function Header() {
  const { isSignedIn } = useUser();
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");

  return (
    <header className="flex items-center justify-between border-b h-15 px-4 sm:px-6 lg:px-8">
      <Link href="/" className="font-medium uppercase tracking-widest">
        ZChat
      </Link>

      <div className="flex items-center gap-2">
        {isSignedIn ? (
          <>
            {!isDashboard && (
              <Link href="/dashboard">
                <Button variant="outline">Dashboard</Button>
              </Link>
            )}
            <UserButton />
          </>
        ) : (
          <SignInButton
            mode="modal"
            forceRedirectUrl="/dashboard"
            signUpForceRedirectUrl="/dashboard"
          >
            <Button variant="outline">Sign In</Button>
          </SignInButton>
        )}
      </div>
    </header>
  );
}

export default Header;
