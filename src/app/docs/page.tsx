import fs from "node:fs";
import path from "node:path";
import Link from "next/link";

type DocKey = "problem" | "solution" | "prd" | "todo";

const DOCS: Array<{ key: DocKey; label: string; filename: string }> = [
  { key: "problem", label: "Problem", filename: "PROBLEM.md" },
  { key: "solution", label: "Solution", filename: "SOLUTION.md" },
  { key: "prd", label: "PRD", filename: "PRD.md" },
  { key: "todo", label: "TODO", filename: "TODO.md" }
];

function readRepoFile(filename: string) {
  const full = path.join(process.cwd(), filename);
  return fs.readFileSync(full, "utf8");
}

export default function DocsPage({ searchParams }: { searchParams?: { doc?: string } }) {
  const doc = (searchParams?.doc || "problem").toLowerCase() as DocKey;
  const active = DOCS.find((d) => d.key === doc) ?? DOCS[0];
  const content = readRepoFile(active.filename);

  return (
    <section className="docPage">
      <div className="docTop">
        <div>
          <div className="eyebrow">내부 문서</div>
          <h1 className="docTitle">프로젝트 문서</h1>
          <div className="explorerSub">PRD/Problem/Solution/TODO를 그대로 확인합니다.</div>
        </div>
        <Link className="textLink" href="/">
          지도로 돌아가기
        </Link>
      </div>

      <div className="docTabs" role="tablist" aria-label="문서 선택">
        {DOCS.map((d) => {
          const on = d.key === active.key;
          return (
            <Link key={d.key} className={on ? "chip chipActive" : "chip"} href={`/docs?doc=${d.key}`} role="tab" aria-selected={on}>
              {d.label}
            </Link>
          );
        })}
      </div>

      <pre className="docPre" aria-label={`${active.label} 내용`}>
        {content}
      </pre>
    </section>
  );
}

