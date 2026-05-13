import { Status } from "@/types";

interface BadgeProps {
  status: Status | "DRAFT" | "FINAL";
  className?: string;
}

export function Badge({ status, className = "" }: BadgeProps) {
  const styles: Record<string, string> = {
    LUNAS: "bg-green-100 text-green-800 border border-green-200",
    DP: "bg-blue-100 text-blue-800 border border-blue-200",
    "BELUM LUNAS": "bg-red-100 text-red-800 border border-red-200",
    DRAFT: "bg-yellow-100 text-yellow-800 border border-yellow-200",
    FINAL: "bg-green-100 text-green-800 border border-green-200",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[status] ?? "bg-gray-100 text-gray-700"} ${className}`}>
      {status}
    </span>
  );
}
