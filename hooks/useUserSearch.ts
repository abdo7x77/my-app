import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { useDebounce } from "./useDebounce"; // تأكد من مسار الاستيراد الصحيح
import { Doc } from "../convex/_generated/dataModel";

export function useUserSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 300); // تأخير البحث لمدة 300ms

  // استعلام Convex للبحث عن المستخدمين
  const searchResults = useQuery(
    api.users.searchUsers,
    debouncedSearchTerm.trim() ? { searchTerm: debouncedSearchTerm } : "skip"
  );

  return {
    searchTerm,
    setSearchTerm,
    // التأكد من أن النتائج هي مصفوفة دائماً (حتى لو كانت undefined في البداية)
    searchResults: (searchResults || []) as Doc<"users">[],
    // حالة التحميل: عندما يكون searchResults غير معرف ولكن هناك مصطلح بحث جاري تنفيذه
    isLoading: searchResults === undefined && debouncedSearchTerm.trim() !== "",
  };
}