import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import {  useCallback, useEffect, useState } from "react";
import { api } from "@/convex/_generated/api";
import {LoadingSpinner}  from "./LoadingSpinner";
import { createToken } from "@/actions/createToken";
import streamClient from "@/lib/stream";

interface UserSyncWrapperProps {
  children: React.ReactNode;
}

export default function UserSyncWrapper({ children }: UserSyncWrapperProps) {
  const { user, isLoaded: isUserLoaded } = useUser();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Convex mutation to sync user 
  const createOrUpdateUser = useMutation(api.users.upsertUser);


  const syncUser = useCallback(async () => {
  if (!user?.id) return;

  try {
    setIsLoading(true);
    setError(null);
    const tokenProvider = async () => {
  if (!user?.id) {
    // التحقق من وجود المستخدم
    throw new Error("User is not authenticated");
  }
  
  // استدعاء دالة الخادم لإنشاء التوكن
  const token = await createToken(user.id); 
  
  return token; // إعادة التوكن
};
    // 1. Save user to Convex
    await createOrUpdateUser({
      userId: user.id,
        name:
          user.fullName ||
          user.firstName ||
          user.emailAddresses[0]?.emailAddress ||
          "Unknown User",
      email: user.emailAddresses[0]?.emailAddress || "",
      imageUrl: user.imageUrl || "",
 });
  // 2. ربط المستخدم بخدمة Stream Chat (Connect user to Stream)
await streamClient.connectUser(
  {
    // المُعرف الوحيد للمستخدم (Required)
    id: user.id, 
    
    // اسم العرض للمستخدم (Displayed Name)
    name:
      user.fullName ||
      user.firstName ||
      user.emailAddresses[0]?.emailAddress || // استخدام optional chaining للوصول الآمن للبريد
      "Unknown User",
      
    // صورة الملف الشخصي للمستخدم
    image: user.imageUrl || "", 
  },
  // دالة مزود التوكن التي تتصل بالخادم لإنشاء التوكن
  tokenProvider
);

  } catch (err) {
    console.error("Failed to sync user:", err);
    setError(err instanceof Error ? err.message : "Failed to sync user");
  } finally {
    setIsLoading(false);
  }
 }, [createOrUpdateUser, user]);

   const disconnectUser = useCallback(async () => {
  try {
    // 1. استدعاء الدالة لقطع اتصال المستخدم من Stream Chat
    await streamClient.disconnectUser(); 
  } catch (err) {
    // 2. معالجة أي أخطاء قد تحدث أثناء عملية قطع الاتصال
    console.error("Failed to disconnect user:", err);
  }
 }, []); // استخدام useCallback مع مصفوفة تبعيات فارغة يعني أن الدالة لن تتغير
  // Effect to sync user when loaded
  
  useEffect(() => {
  // 1. الشرط الأولي: ننتظر حتى يتم تحميل حالة المستخدم بالكامل (من Clerk أو أي نظام مصادقة آخر)
  if (!isUserLoaded) return;

  // 2. منطق الربط وقطع الاتصال بناءً على وجود المستخدم
  if (user) {
    // إذا كان هناك مستخدم: قم بربطه بخدمة Stream Chat
    syncUser(); 
  } else {
    // إذا لم يكن هناك مستخدم (سجل خروج): 
    // أ. اقطع اتصاله من Stream Chat
    disconnectUser();
    // ب. أوقف حالة التحميل (إذا كانت مشغلة)
    setIsLoading(false);
  }

  // // دالة التنظيف (Cleanup function)
  // 3. هذه الدالة تعمل عند إزالة المكون أو عند تغيير التبعيات 
  return () => {
    // إذا كان هناك مستخدم لا يزال مربوطاً: اقطع اتصاله لضمان نظافة العملية
    if (user) {
      disconnectUser();
    }
  };
}, [user, isUserLoaded, syncUser, disconnectUser]); // جميع التبعيات (dependencies) مذكورة بشكل صحيح.
  // Loading state
  if (!isUserLoaded || isLoading) {
  return (
    <LoadingSpinner
      size="lg"
      message={!isUserLoaded ? "Loading..." : "Syncing user data..."}
      className="min-h-screen"
    />
  );
 }



  if (error) {
    return (
      <div className="flex  items-center justify-center  bg-white px-6">
        <p className="text-red-500 text-lg font-semibold mb-2">Sync Error</p>
        <p className="text-gray-600 text-center mb-4">{error}</p>
        <p className="text-gray-500 text-sm text-center">
          Please try restarting the app or contact support if the issue
          persists.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
        <p className="text-gray-600">Syncing your account...</p>
      </div>
    );
  }

  return <>{children}</>;
}
