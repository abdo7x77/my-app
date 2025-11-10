"use client";

import * as React from "react"
import {ChannelList} from "stream-chat-react"
// import { GalleryVerticalEnd } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Button } from "./ui/button"
import { UserButton, useUser } from "@clerk/nextjs"
import { ChannelFilters, ChannelOptions, ChannelSort } from "stream-chat";
import { NewChatDialog } from "./NewChatDialog";




export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { user } = useUser();
  // تأكد من استيراد الأنواع المناسبة إذا كنت تستخدم TypeScript
// import { ChannelFilters, ChannelSort, ChannelOptions } from 'stream-chat';

const filters: ChannelFilters = {
  members: { $in: [user?.id as string] },
  type: { $in: ["messaging", "team"] },
};

const sort: ChannelSort = {
  last_message_at: -1,
  created_at: -1,
};

const options: ChannelOptions = {
  state: true,
  presence: true,
  watch: true, // خيار إضافي مفيد: لمراقبة التغييرات في القنوات
  limit: 10,   // خيار إضافي مفيد: لتحديد عدد القنوات المحملة في البداية
};

  return (
    <Sidebar variant="floating" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
  <SidebarMenuButton size="lg" asChild>
    <div className="flex items-center justify-between w-full">
      <div className="flex flex-col">
        <span className="text-xs text-muted-foreground">
          Welcome back
        </span>
        <span className="text-sm font-semibold">
          {/* استخدام optional chaining لتجنب الأخطاء إذا لم تكن بيانات المستخدم محملة بعد */}
          {user?.firstName} {user?.lastName}
        </span>
      </div>
      <UserButton signInUrl="/sign-in" />
    </div>
  </SidebarMenuButton>
</SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className="gap-2">
            <NewChatDialog >
           <Button className="w-full" variant="outline">Start New Chat</Button>
           </NewChatDialog>
           {/* قائمة القنوات باستخدام مكون ChannelList من مكتبة stream-chat-react */}
       <ChannelList
  sort={sort}
  filters={filters}
  options={options}
  // تخصيص ما يظهر عندما لا توجد قنوات لعرضها
  EmptyStateIndicator={() => (
    <div className="flex flex-col items-center justify-center h-full py-12 px-4">
      {/* أيقونة معبرة (يمكن استبدالها بـ SVG أو صورة) */}
      <div className="text-6xl mb-6 opacity-20">💬</div>
      
      {/* العنوان الرئيسي للحالة الفارغة */}
      <h2 className="text-xl font-medium text-foreground mb-2">
        Ready to chat?
      </h2>
      
      {/* نص توضيحي */}
      <p className="text-sm text-muted-foreground text-center leading-relaxed max-w-[200px]">
        Your conversations will appear here once you start chatting with others.
      </p>
    </div>
  )}
/> 
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
