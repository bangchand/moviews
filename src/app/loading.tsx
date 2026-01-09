import Skeleton from "@/component/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Skeleton */}
      <div className="relative h-screen w-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl space-y-4">
            <Skeleton className="h-12 w-3/4" /> {/* Title */}
            <div className="flex gap-4">
               <Skeleton className="h-6 w-16" /> {/* Rating */}
               <Skeleton className="h-6 w-12" /> {/* Year */}
            </div>
            <Skeleton className="h-24 w-full" /> {/* Description */}
            <div className="flex gap-4 pt-4">
              <Skeleton className="h-12 w-32 rounded-full" /> {/* Button */}
              <Skeleton className="h-12 w-12 rounded-full" /> {/* Button */}
              <Skeleton className="h-12 w-12 rounded-full" /> {/* Button */}
            </div>
          </div>
        </div>
      </div>

      {/* Slider Skeleton */}
      <div className="container mx-auto px-6 -mt-32 relative z-10 space-y-10 pb-20">
        {[1, 2, 3].map((section) => (
          <div key={section} className="space-y-4">
            <Skeleton className="h-8 w-48" /> {/* Section Title */}
            <div className="flex gap-4 overflow-hidden">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <Skeleton key={item} className="h-[240px] w-[160px] shrink-0 rounded-xl" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
