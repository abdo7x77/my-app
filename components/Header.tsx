"use client";

import { SignInButton, UserButton } from "@clerk/nextjs";
import { Authenticated, Unauthenticated } from "convex/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";

function Header() {
  // 1. Hook and variable must be inside the component function
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");

  // 2. The return statement must be inside the component function
  return (
    <header className="flex items-center justify-between border-b h-15 px-4 sm:px-6 lg:px-8">
      <Link href="/dashboard" className="font-medium uppercase tracking-widest">
       ZChat
      </Link>
      <div className="flex items-center gap-2">
        <Authenticated>
          {
            !isDashboard &&(
              <Link href="/dashboard">
                <Button variant="outline">Dashboard</Button>
              </Link>
            )
          }
          <UserButton />
        </Authenticated>

        <Unauthenticated >

          <SignInButton mode="modal"
        forceRedirectUrl="/dashboard"
        signUpForceRedirectUrl="/dashboard">
            <Button variant="outline">Sign In</Button>
          </SignInButton>

        </Unauthenticated>
      </div>
    </header>
  );
}

export default Header;