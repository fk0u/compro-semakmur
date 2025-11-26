import React from "react";

const ArticleCardSkeleton: React.FC = () => {
    return (
        <div className="animate-pulse">
            <div className="h-full bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
                {/* Image Skeleton */}
                <div className="relative aspect-[16/9] bg-slate-200 dark:bg-slate-700" />

                {/* Content Skeleton */}
                <div className="p-6 space-y-4">
                    {/* Category & Reading Time */}
                    <div className="flex items-center gap-3">
                        <div className="h-4 w-20 bg-slate-200 dark:bg-slate-700 rounded" />
                        <div className="h-4 w-4 bg-slate-200 dark:bg-slate-700 rounded-full" />
                        <div className="h-4 w-16 bg-slate-200 dark:bg-slate-700 rounded" />
                    </div>

                    {/* Title */}
                    <div className="space-y-2">
                        <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                        <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
                    </div>

                    {/* Excerpt */}
                    <div className="space-y-2">
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full" />
                        <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-2/3" />
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                        <div className="h-4 w-32 bg-slate-200 dark:bg-slate-700 rounded" />
                        <div className="h-4 w-16 bg-slate-200 dark:bg-slate-700 rounded" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArticleCardSkeleton;
