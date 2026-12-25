import { redirect } from "next/navigation";
import { getLearnerSession } from "@/lib/learner-auth";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

export async function requireActiveLearner() {
  const session = await getLearnerSession();

  if (!session) {
    redirect("/learn/login");
  }

  await connectToDatabase();

  const user = await User.findOne({
    _id: session.userId,
    isActive: true,
  })
    .select("fullName email role")
    .lean();

  if (!user) {
    redirect("/learn/login");
  }

  return {
    id: user._id.toString(),
    fullName: user.fullName,
    email: user.email,
    role: user.role,
  };
}
