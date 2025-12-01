import React from "react";
import { cn } from "@/lib/utils";

interface SectionBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export default function SectionBadge({ children, className, ...props }: SectionBadgeProps) {
    return (
        <div
            className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-br from-[#2383F4] to-[#42D0A3] text-white text-xs font-bold tracking-wide uppercase shadow-lg shadow-[#2383F4]/30",
                className
            )}
            {...props}
        >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
            {children}
        </div>
    );
}
