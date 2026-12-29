import Image from "next/image";

interface OrganizationProps {
  name: string;
  role: string;
  date: string;
  logo?: string;
  credentialUrl?: string;
  credentialCode?: string;
}

export default function Organization({
  name,
  role,
  date,
  logo,
  credentialUrl,
  credentialCode,
}: OrganizationProps) {
  return (
    <div className="flex items-center gap-4">
      {/* Logo */}
      <div className="relative w-20 h-20 rounded-xl bg-surface border border-border flex items-center justify-center shrink-0 overflow-hidden">
        {logo ? (
          <Image
            src={logo}
            alt={`${name} logo`}
            fill
            sizes="80px"
            className="object-cover"
          />
        ) : (
          <span className="text-xs text-muted font-semibold">
            {name
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 3)}
          </span>
        )}
      </div>

      {/* Organization info */}
      <div className="flex-1">
        <h3 className="font-medium">{name}</h3>
        <p className="text-sm text-muted">{role}</p>
        {credentialUrl && (
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <a
              href={credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-accent border border-border rounded-md px-3 py-1.5 hover:bg-surface transition-colors"
            >
              Show credential ↗
            </a>

            {credentialCode && (
              <span className="text-xs text-subtle">
                Credential ID: {credentialCode}
              </span>
            )}
          </div>
        )}
      </div>

      <span className="text-xs text-subtle text-right">{date}</span>
    </div>
  );
}
