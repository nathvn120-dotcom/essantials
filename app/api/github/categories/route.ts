import { NextResponse } from "next/server";

const GITHUB_API = "https://api.github.com";

function githubHeaders() {
  return {
    Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github.v3+json",
    "Content-Type": "application/json",
  };
}

async function getFile(filePath: string) {
  const res = await fetch(
    `${GITHUB_API}/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/contents/${filePath}`,
    { headers: githubHeaders(), cache: "no-store" }
  );
  if (!res.ok) return null;
  return res.json();
}

async function putFile(filePath: string, content: string, sha: string, message: string) {
  const res = await fetch(
    `${GITHUB_API}/repos/${process.env.GITHUB_OWNER}/${process.env.GITHUB_REPO}/contents/${filePath}`,
    {
      method: "PUT",
      headers: githubHeaders(),
      body: JSON.stringify({
        message,
        content: Buffer.from(content).toString("base64"),
        sha,
      }),
    }
  );
  return res.json();
}

export async function GET() {
  try {
    const file = await getFile("data/categories.json");
    if (!file) {
      return NextResponse.json({ categories: [], collections: [] });
    }
    const decoded = Buffer.from(file.content, "base64").toString("utf-8");
    return NextResponse.json(JSON.parse(decoded));
  } catch {
    return NextResponse.json({ categories: [], collections: [] });
  }
}

export async function PUT(req: Request) {
  try {
    const categories = await req.json();
    const file = await getFile("data/categories.json");
    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }
    await putFile(
      "data/categories.json",
      JSON.stringify(categories, null, 2),
      file.sha,
      "chore: update categories.json"
    );
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}
