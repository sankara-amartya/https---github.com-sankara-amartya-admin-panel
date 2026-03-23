import { useQuery } from "@tanstack/react-query";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import type { UserProfile } from "../app-types";

export const useStudents = (teacherId?: string) => {
  return useQuery<UserProfile[]>({
    queryKey: ["students", teacherId],
    queryFn: async () => {
      const usersRef = collection(db, "users");
      let q = query(usersRef, where("role", "==", "student"));
      
      if (teacherId) {
        q = query(q, where("teacherId", "==", teacherId));
      }
      
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserProfile));
    },
  });
};

export const useTeachers = () => {
  return useQuery<UserProfile[]>({
    queryKey: ["teachers"],
    queryFn: async () => {
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("role", "==", "teacher"));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as UserProfile));
    },
  });
};
