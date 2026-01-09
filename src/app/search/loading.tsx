import { ArrowLeft } from "lucide-react";
import Skeleton from "@/component/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-10">
      <div className="container mx-auto px-6">
        <div className="inline-flex items-center gap-2 text-gray-400 mb-6">
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </div>
        
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <span className="w-1 h-8 bg-primary rounded-full"></span>
          Searching...
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-2/3 rounded-xl w-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
