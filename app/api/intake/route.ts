import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

type IntakeSubmission = {
  fullName: string;
  email: string;
  phone?: string;
  currentRole: string;
  targetRole: string;
  targetCompany?: string;
  interviewDate?: string;
  servicePackage: string;
  biggestChallenge: string;
  resumeLink?: string;
  consent: string;
};

const requiredFields: Array<keyof IntakeSubmission> = [
  "fullName",
  "email",
  "currentRole",
  "targetRole",
  "servicePackage",
  "biggestChallenge",
  "consent"
];

const dataFilePath = path.join(process.cwd(), "submissions.json");

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<IntakeSubmission>;
    const missingField = requiredFields.find((field) => !body[field]);

    if (missingField) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (body.consent !== "accepted") {
      return NextResponse.json(
        { error: "Consent is required before submitting the intake form." },
        { status: 400 }
      );
    }

    const submission = {
      id: crypto.randomUUID(),
      submittedAt: new Date().toISOString(),
      fullName: String(body.fullName).trim(),
      email: String(body.email).trim(),
      phone: String(body.phone || "").trim(),
      currentRole: String(body.currentRole).trim(),
      targetRole: String(body.targetRole).trim(),
      targetCompany: String(body.targetCompany || "").trim(),
      interviewDate: String(body.interviewDate || "").trim(),
      servicePackage: String(body.servicePackage).trim(),
      biggestChallenge: String(body.biggestChallenge).trim(),
      resumeLink: String(body.resumeLink || "").trim(),
      consent: body.consent
    };

    let submissions: unknown[] = [];

    try {
      const existing = await fs.readFile(dataFilePath, "utf8");
      submissions = JSON.parse(existing) as unknown[];
    } catch (error) {
      const isMissingFile =
        error instanceof Error && "code" in error && error.code === "ENOENT";

      if (!isMissingFile) {
        throw error;
      }
    }

    submissions.push(submission);
    await fs.writeFile(dataFilePath, JSON.stringify(submissions, null, 2));

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to save this submission right now." },
      { status: 500 }
    );
  }
}
