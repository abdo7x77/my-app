import { StreamChat } from "stream-chat";

// التحقق من وجود مفتاح API العام
if (!process.env.NEXT_PUBLIC_STREAM_API_KEY) {
  throw new Error("NEXT_PUBLIC_STREAM_API_KEY is not set");
}

// التحقق من وجود مفتاح السر (الخاص بالخادم)
if (!process.env.STREAM_API_SECRET_KEY) {
  throw new Error("STREAM_API_SECRET_KEY is not set");
}

// // تهيئة عميل الخادم (Initialize a Server Client)
export const serverClient = StreamChat.getInstance(
  process.env.NEXT_PUBLIC_STREAM_API_KEY, // المفتاح العام (API Key)
  process.env.STREAM_API_SECRET_KEY      // مفتاح السر (Secret Key)
);