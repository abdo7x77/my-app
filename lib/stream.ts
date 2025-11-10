 import { StreamChat } from "stream-chat"; // تم تصحيح مسار الاستيراد

// التحقق من وجود مفتاح API
if (!process.env.NEXT_PUBLIC_STREAM_API_KEY) {
  // استخدام "NEXT_PUBLIC_STREAM_API_KEY" ليكون متوافقاً مع Next.js
  throw new Error("NEXT_PUBLIC_STREAM_API_KEY is not set");
}

// تهيئة عميل Stream Chat (Initialize Stream Chat client)
const streamClient = StreamChat.getInstance(
  process.env.NEXT_PUBLIC_STREAM_API_KEY,
); // يفضل وضع الفاصلة (,) بعد المتغير الأول

// تصدير العميل المهيأ
export default streamClient;