import {
  siPython,
  siJavascript,
  siC,
  siRust,
  siPytorch,
  siVllm,
  siNvidia,
  siFlask,
  siDjango,
  siPostgresql,
  siMysql,
  siMongodb,
  siDocker,
  siLinux,
  siGit,
  siGithub,
  siX,
  siHashnode,
  siGmail,
} from 'simple-icons';

// Explicit registry keeps the bundle to the icons actually used.
const brand = {
  siPython,
  siJavascript,
  siC,
  siRust,
  siPytorch,
  siVllm,
  siNvidia,
  siFlask,
  siDjango,
  siPostgresql,
  siMysql,
  siMongodb,
  siDocker,
  siLinux,
  siGit,
  siGithub,
  x: siX,
  github: siGithub,
  hashnode: siHashnode,
  email: siGmail,
};

// simple-icons no longer ships LinkedIn; this is a plain "in" mark.
const LINKEDIN =
  'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.92 1.3-1.92 2.64V21h-4V9.75Z';

export function BrandIcon({ name, className = 'h-6 w-6', title }) {
  const path = name === 'linkedin' ? LINKEDIN : brand[name]?.path;
  if (!path) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path d={path} />
    </svg>
  );
}

export function Arrow({ className = 'h-4 w-4', direction = 'up-right' }) {
  const rotate = { 'up-right': 0, right: 45, down: 135, up: -45, left: -135 }[direction];
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}>
      <path d="M4 12 12 4M5.5 4H12v6.5" strokeLinecap="square" />
    </svg>
  );
}
