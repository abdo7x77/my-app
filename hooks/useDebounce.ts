import { useState, useEffect } from "react";

// دالة عامة (Generic Function) تقبل أي نوع T
export function useDebounce<T>(value: T, delay: number): T {
  // حالة لتخزين القيمة المؤجلة
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // إعداد مؤقت (Timer) لتحديث القيمة بعد انتهاء المهلة المحددة
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // دالة تنظيف (Cleanup Function): تعمل إذا تغيرت القيمة أو المهلة قبل انتهاء المؤقت الحالي
    // تقوم بإلغاء المؤقت السابق لتبدأ واحداً جديداً
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]); // إعادة تشغيل التأثير فقط عند تغير القيمة أو المهلة

  return debouncedValue;
}