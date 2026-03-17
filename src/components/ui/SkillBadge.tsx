export default function SkillBadge({ name }: { name: string }) {
  return (
    <span className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-100">
      {name}
    </span>
  );
}
