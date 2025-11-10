"use client";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  useChatContext,
  Channel,
  Window,
  ChannelHeader,
  MessageList,
  MessageInput,
  Thread,
} from "stream-chat-react";
import Image from "next/image";
import { LogOutIcon, VideoIcon, ShieldAlert, Edit2 } from "lucide-react";
import { CustomChannelData } from "stream-chat";

function Dashboard() {
  const { user } = useUser();
  const router = useRouter();
  const { channel, setActiveChannel } = useChatContext();

  const [open, setOpen] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState("");

  if (!channel) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h2 className="text-2xl font-semibold text-muted-foreground mb-4">
          No chat selected
        </h2>
        <p className="text-muted-foreground">
          Select a chat from the sidebar or start a new conversation
        </p>
      </div>
    );
  }

  const members = Object.values(channel?.state?.members || {});
  const channelName = (channel?.data as { name?: string })?.name || "Unnamed Channel";
  const adminId = channel?.data?.created_by?.id; // منشئ القناة
  const currentUserId = user?.id;

  const handleCall = () => {
    if (!channel) return;
    router.push(`/dashboard/video-call/${channel.id}`);
  };

  const handleLeaveChat = async () => {
    if (!channel || !user?.id) return;
    const confirm = window.confirm("Are you sure you want to leave the chat?");
    if (!confirm) return;

    try {
      await channel.removeMembers([user.id]);
      setActiveChannel(undefined);
      router.push("/dashboard");
    } catch (error) {
      console.error("Error leaving chat:", error);
    }
  };

  const handleRemoveMember = async (memberId: string) => {
    if (!channel) return;
    const confirm = window.confirm("Remove this member from the group?");
    if (!confirm) return;

    try {
      await channel.removeMembers([memberId]);
      alert("Member removed successfully!");
    } catch (error) {
      console.error("Error removing member:", error);
    }
  };

  return (
    <div className="flex flex-col w-full flex-1">
      <Channel channel={channel}>
        <Window>
          <div className="flex items-center justify-between p-3 border-b bg-background sticky top-0 z-10">
            <div
              className="cursor-pointer hover:opacity-80 transition"
              onClick={() => setOpen(true)}
            >
              <ChannelHeader />
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleCall}
                className="gap-2"
              >
                <VideoIcon className="w-4 h-4" />
                <span className="hidden sm:inline">Video Call</span>
              </Button>

              <Button
                variant="outline"
                onClick={handleLeaveChat}
                className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
              >
                <LogOutIcon className="w-4 h-4 mr-2" />
                Leave Chat
              </Button>
            </div>
          </div>

          <MessageList />
          <div className="sticky bottom-0 w-full bg-background">
            <MessageInput />
          </div>
        </Window>

        <Thread />
      </Channel>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between gap-2">
              <div className="flex flex-col">
                <span className="font-semibold text-lg">{channelName}</span>
                <span className="text-xs text-muted-foreground">
                  Members: {members.length}
                </span>
              </div>

              {currentUserId === adminId && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setIsEditingName(true);
                    setEditedName(channelName);
                  }}
                  className="flex items-center gap-1"
                >
                  <Edit2 className="w-4 h-4" /> Edit
                </Button>
              )}
            </DialogTitle>
            <DialogDescription>
              View members and manage your group
            </DialogDescription>
          </DialogHeader>

          {isEditingName && (
            <div className="mt-2 flex gap-2">
              <input
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                placeholder="Enter new group name"
                className="border p-1 rounded-md flex-1"
              />
              <Button
                onClick={async () => {
                  if (!channel) return;
                  try {
                    // ✅ استخدام as any لتجنب TypeScript error
                    await channel.update({ name: editedName } as Partial<CustomChannelData>);
                    setIsEditingName(false);
                  } catch (error) {
                    console.error("Failed to update channel name:", error);
                  }
                }}
              >
                Save
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsEditingName(false)}
              >
                Cancel
              </Button>
            </div>
          )}

          <div className="mt-4 space-y-3">
            {members.length > 0 ? (
              members.map((m: { user?: { id: string; name?: string; image?: string } }) => {
                const isAdmin = m.user?.id === adminId;
                const isCurrentUserAdmin = currentUserId === adminId;
                return (
                  <div
                    key={m.user?.id}
                    className="flex items-center justify-between gap-3 bg-muted/40 p-2 rounded-md"
                  >
                    <div className="flex items-center gap-3">
                      <Image
                        src={m.user?.image || "/default-avatar.png"}
                        alt={m.user?.name || "User"}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                      <div>
                        <p className="text-sm font-medium flex items-center gap-1">
                          {m.user?.name || m.user?.id}
                          {isAdmin && (
                            <span className="text-xs text-green-600 font-semibold px-2 py-0.5 rounded-md flex items-center gap-1">
                              <ShieldAlert className="w-3 h-3 text-green-500 font-semibold" /> Admin
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {m.user?.id}
                        </p>
                      </div>
                    </div>

                    {isCurrentUserAdmin && !isAdmin && (
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          if (m.user?.id) {
                            handleRemoveMember(m.user.id);
                          }
                        }}
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="text-center text-sm text-muted-foreground">
                No members found.
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Dashboard;
