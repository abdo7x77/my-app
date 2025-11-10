import { useChatContext } from "stream-chat-react";

export const useCreateNewChat = () => {
  const { client: streamClient } = useChatContext();

  const createNewChat = async ({
    members,
    createdBy,
    groupName,
    groupImageUrl, // ✅ رابط الصورة بعد الرفع
  }: {
    members: string[];
    createdBy: string;
    groupName?: string;
    groupImageUrl?: string;
  }) => {
    if (!streamClient) return;

    const isGroupChat = members.length > 2;

    // التحقق من وجود قناة واحدة لشخصين فقط
    if (!isGroupChat) {
      const existingChannel = await streamClient.queryChannels(
        {
          type: "messaging",
          members: { $eq: members },
        },
        { last_message_at: -1 },
        { limit: 1 }
      );

      if (existingChannel.length > 0) {
        const channel = existingChannel[0];
        return channel;
      }
    }

    const channelId = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}`;

    try {
      const channelData: {
        members: string[];
        created_by_id: string;
        name?: string;
        image?: string; // ✅ لإضافة رابط الصورة
      } = {
        members,
        created_by_id: createdBy,
      };

      if (isGroupChat) {
        channelData.name = groupName || `Group chat (${members.length} members)`;
        if (groupImageUrl) {
          channelData.image = groupImageUrl;
        }
      }

      const channel = streamClient.channel(
        isGroupChat ? "team" : "messaging",
        channelId,
        channelData
      );

      await channel.watch({ presence: true });
      return channel;
    } catch (error) {
      throw error;
    }
  };

  return createNewChat;
};
