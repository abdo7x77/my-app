"use client";
import { AppSidebar } from "@/components/app-sidebar"

import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

import UserSyncWrapper from "@/components/UserSyncWrapper";
import streamClient from "@/lib/stream";
import Link from "next/dist/client/link";
import { Chat } from "stream-chat-react";
import "stream-chat-react/dist/css/v2/index.css";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <UserSyncWrapper>
      <Chat client={streamClient} theme="messaging light">
        <SidebarProvider
      style={
        {
          "--sidebar-width": "19rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-4">
         <SidebarTrigger className="-ml-1" />

{/* تم إصلاح التنسيق هنا: 
  تم نقل "orientation" ليكون داخل الوسم
*/}
<Separator
  orientation="vertical"
  className="mr-2 data-[orientation=vertical]:h-4"
/>

{/* الخطأ الأحمر هنا سيختفي بمجرد إضافة 
  `import Link from "next/link";`
*/}
<Link href="/dashboard">
  <h1 className="text-lg font-bold tracking-wider uppercase">
    ZChat
  </h1>
</Link>
          
        </header>
        <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
      </Chat>
    </UserSyncWrapper>
  );
}
export default Layout;