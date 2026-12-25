import type { Metadata } from "next";
import { getLearnerSession } from "@/lib/learner-auth";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import LearnerNavbar from "@/components/learning/LearnerNavbar";

export const metadata: Metadata = {
  title: {
    default: "Learning Studio | PREM'S Pencil Sketches",
    template: "%s | Learning Studio",
  },
  description:
    "Learn pencil sketching from scratch with step-by-step tutorials, grid drawing tools, and shading techniques.",
};

export default async function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let learnerName: string | null = null;

  try {
    const session = await getLearnerSession();

    if (session) {
      await connectToDatabase();
      const user = await User.findOne({
        _id: session.userId,
        isActive: true,
      })
        .select("fullName")
        .lean();

      if (user) {
        learnerName = user.fullName;
      }
    }
  } catch {
    // Session check failed — treat as unauthenticated
  }

  return (
    <div className="min-h-screen bg-[#f8f5f0]">
      <LearnerNavbar learnerName={learnerName} />
      {children}
    </div>
  );
}
