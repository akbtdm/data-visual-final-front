import type { ReactNode } from "react";

type PanelProps = {
  className?: string;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  padding?: boolean;
};

export function Panel({
  className = "",
  title,
  description,
  actions,
  padding = true,
  children,
}: PanelProps) {
  return (
    <div className={`panel ${padding ? "panel-pad" : ""} ${className}`.trim()}>
      {(title || actions) && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            {title ? (
              <h3 className="text-base font-semibold tracking-tight text-zinc-100">{title}</h3>
            ) : null}
            {description ? (
              <p className="mt-1 max-w-xl text-sm text-zinc-400">{description}</p>
            ) : null}
          </div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </div>
      )}
      {children}
    </div>
  );
}
