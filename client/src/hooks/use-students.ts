import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Student, InsertStudent } from "@shared/schema";

export function useStudents(search?: string, className?: string) {
  const params = new URLSearchParams();
  if (search) params.append("search", search);
  if (className && className !== "all") params.append("class", className);
  
  const queryString = params.toString();
  const url = `/api/students${queryString ? `?${queryString}` : ""}`;
  
  return useQuery<Student[]>({
    queryKey: ["/api/students", search, className],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch students");
      return res.json();
    },
  });
}

export function useStudent(id: number) {
  return useQuery<Student>({
    queryKey: ["/api/students", id],
    enabled: !!id,
  });
}

export function useCreateStudent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (student: InsertStudent) => {
      const res = await apiRequest("POST", "/api/students", student);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/students"] });
    },
  });
}

export function useUpdateStudent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertStudent> }) => {
      const res = await apiRequest("PUT", `/api/students/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/students"] });
    },
  });
}

export function useDeleteStudent() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("DELETE", `/api/students/${id}`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/students"] });
    },
  });
}
