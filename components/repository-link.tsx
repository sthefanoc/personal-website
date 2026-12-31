export function RepositoryLink({ repository }: { repository: string }) {
  return (
    <a
      className="text-link wrap-anywhere"
      href={`https://github.com/sthefanoc/${repository}`}
    >
      GitHub · {repository}
    </a>
  );
}
