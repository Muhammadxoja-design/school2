import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Attendance, InsertAttendance } from "@shared/schema";

export function useAttendance(date?: string, className?: string, studentId?: number) {
  const params = new URLSearchParams();
  if (date) params.append("date", date);
  if (className) params.append("class", className);
  if (studentId) params.append("studentId", studentId.toString());
  
  const queryString = params.toString();
  const url = `/api/attendance${queryString ? `?${queryString}` : ""}`;
  
  return useQuery<Attendance[]>({
    queryKey: ["/api/attendance", date, className, studentId],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch attendance");
      return res.json();
    },
  });
}

export function useCreateAttendance() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (attendance: InsertAttendance) => {
      const res = await apiRequest("POST", "/api/attendance", attendance);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/attendance"] });
    },
  });
}

export function useUpdateAttendance() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<InsertAttendance> }) => {
      const res = await apiRequest("PUT", `/api/attendance/${id}`, data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/attendance"] });
    },
  });
}

export function useDeleteAttendance() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await apiRequest("DELETE", `/api/attendance/${id}`);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/attendance"] });
    },
  });
}

export function useAttendanceStatistics() {
  return useQuery({
    queryKey: ["/api/statistics/attendance"],
    queryFn: async () => {
      const res = await fetch("/api/statistics/attendance");
      if (!res.ok) throw new Error("Failed to fetch attendance statistics");
      return res.json();
    },
  });
}
