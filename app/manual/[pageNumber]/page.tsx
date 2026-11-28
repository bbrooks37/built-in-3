import { Suspense } from "react";
import manualData from "@/data/manual_data.json";
import BuilderManualPage from "@/components/BuilderManualPage";

// Single source of truth for the manual length (always 40 pages).
const TOTAL_PAGES = 40;

type ManualPageParams = {
  params: Promise<{ pageNumber: string }>;
};

async function ManualContent({ params }: ManualPageParams) {
  const { pageNumber } = await params;
  const currentNum = parseInt(pageNumber, 10) || 1;

  if (currentNum < 1 || currentNum > TOTAL_PAGES) {
    return (
      <div
        className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4 px-6 text-center selection:bg-[#a3e635] selection:text-black"
        style={{ fontFamily: "Verdana, sans-serif" }}
      >
        <p className="text-sm font-bold tracking-widest uppercase text-[#a3e635]">
          MANUAL ROUTE
        </p>
        <p className="text-lg font-bold">Page {currentNum} not found.</p>
      </div>
    );
  }

  const pageData = manualData.find((p: any) => p.pageNumber === currentNum);

  if (!pageData) {
    return (
      <div
        className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4 px-6 text-center selection:bg-[#a3e635] selection:text-black"
        style={{ fontFamily: "Verdana, sans-serif" }}
      >
        <p className="text-sm font-bold tracking-widest uppercase text-[#a3e635]">
          MANUAL ROUTE
        </p>
        <p className="text-lg font-bold">Page {currentNum} not found.</p>
      </div>
    );
  }

  return <BuilderManualPage pageData={pageData} totalPages={TOTAL_PAGES} />;
}

export default function ManualPage({ params }: ManualPageParams) {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-screen bg-black text-[#a3e635] flex items-center justify-center text-xs font-bold tracking-[0.2em] uppercase"
          style={{ fontFamily: "Verdana, sans-serif" }}
        >
          Loading page...
        </div>
      }
    >
      <ManualContent params={params} />
    </Suspense>
  );
}