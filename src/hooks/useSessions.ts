import { useQuery } from "@tanstack/react-query";
import { collection, query, getDocs, orderBy, limit } from "firebase/firestore";
import { db } from "../firebase";
import type { Session } from "../app-types";

export const useSessions = (userId: string, limitCount = 10) => {
  return useQuery<Session[]>({
    queryKey: ["sessions", userId, limitCount],
    queryFn: async () => {
      const sessionsRef = collection(db, "users", userId, "sessions");
      const q = query(sessionsRef, orderBy("date", "desc"), limit(limitCount));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Session));
    },
    enabled: !!userId,
  });
};
