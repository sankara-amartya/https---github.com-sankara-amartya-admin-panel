import { useQuery } from "@tanstack/react-query";
import { collection, query, getDocs, orderBy, limit } from "firebase/firestore";
import { db } from "../firebase";
import type { Exam } from "../app-types";

export const useExams = (userId: string, limitCount = 10) => {
  return useQuery<Exam[]>({
    queryKey: ["exams", userId, limitCount],
    queryFn: async () => {
      const examsRef = collection(db, "users", userId, "exams");
      const q = query(examsRef, orderBy("takenAt", "desc"), limit(limitCount));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Exam));
    },
    enabled: !!userId,
  });
};
