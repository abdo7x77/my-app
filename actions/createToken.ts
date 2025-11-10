// @/actions/createToken.ts
'use server'; // توجيه خاص بـ Next.js للإشارة إلى أن هذه دالة خادم (Server Action)

import { serverClient } from "@/lib/streamServer";

// دالة غير متزامنة (Async Function) لإنشاء التوكن
export async function createToken(userId: string) {
  // استخدام serverClient لإنشاء التوكن بناءً على معرف المستخدم (userId)
  const token = serverClient.createToken(userId);
  console.log("creating token for user", userId);

  // إعادة التوكن الذي تم إنشاؤه
  return token;
}