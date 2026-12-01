import type { ComponentType, SVGProps } from "react";
import {
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Headset,
  Layers,
  Network,
  Palette,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  Users,
  Wrench,
  Zap,
} from "lucide-react";

type IconProps = SVGProps<SVGSVGElement> & { className?: string };

const ReactIcon = (props: IconProps) => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" {...props}>
    <circle cx="0" cy="0" r="2.05" fill="#087EA4" />
    <g stroke="#087EA4" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const NextjsIcon = (props: IconProps) => (
  <svg viewBox="0 0 180 180" {...props}>
    <mask
      id="nextjs-mask"
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="180"
      height="180"
      style={{ maskType: "alpha" }}
    >
      <circle cx="90" cy="90" r="90" fill="black" />
    </mask>
    <g mask="url(#nextjs-mask)">
      <circle
        cx="90"
        cy="90"
        r="90"
        className="fill-foreground"
      />
      <path
        d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
        fill="url(#nextjs-paint0)"
      />
      <rect
        x="115"
        y="54"
        width="12"
        height="72"
        fill="url(#nextjs-paint1)"
      />
    </g>
    <defs>
      <linearGradient
        id="nextjs-paint0"
        x1="109"
        y1="116.5"
        x2="144.5"
        y2="160.5"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="var(--background)" />
        <stop offset="1" stopColor="var(--background)" stopOpacity="0" />
      </linearGradient>
      <linearGradient
        id="nextjs-paint1"
        x1="121"
        y1="54"
        x2="120.799"
        y2="106.875"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="var(--background)" />
        <stop offset="1" stopColor="var(--background)" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

const TypeScriptIcon = (props: IconProps) => (
  <svg viewBox="0 0 256 256" {...props}>
    <rect width="256" height="256" rx="28" fill="#3178C6" />
    <path
      d="M150.5 200.5v27.6c4.5 2.3 9.8 4 15.9 5.2 6.1 1.2 12.6 1.7 19.4 1.7 6.6 0 12.9-.6 18.9-1.9 6-1.3 11.2-3.4 15.7-6.3 4.5-2.9 8-6.7 10.7-11.4 2.6-4.7 3.9-10.5 3.9-17.4 0-5-.7-9.4-2.2-13.2a30.7 30.7 0 0 0-6.5-10.1c-2.8-2.9-6.2-5.6-10.1-7.9-3.9-2.3-8.4-4.5-13.3-6.6-3.6-1.5-6.9-2.9-9.8-4.4-2.9-1.4-5.3-2.8-7.3-4.3-2-1.5-3.6-3-4.7-4.7-1.1-1.6-1.6-3.5-1.6-5.6 0-1.9.5-3.6 1.5-5.1 1-1.5 2.4-2.8 4.1-3.9 1.8-1.1 4-1.9 6.6-2.5 2.6-.6 5.5-.9 8.6-.9 2.3 0 4.7.2 7.3.5 2.6.3 5.1.9 7.7 1.6 2.6.7 5.1 1.6 7.6 2.7 2.4 1.1 4.7 2.4 6.8 3.8v-25.8c-4.2-1.6-8.8-2.8-13.8-3.6-5-.8-10.7-1.2-17.1-1.2-6.6 0-12.8.7-18.7 2.1-5.9 1.4-11 3.6-15.5 6.6-4.5 3-8 6.8-10.6 11.4-2.6 4.6-3.9 10.2-3.9 16.6 0 8.2 2.4 15.2 7.1 21.1 4.8 5.8 12 10.7 21.6 14.8 3.7 1.5 7.2 3.1 10.6 4.6 3.3 1.5 6.1 3 8.5 4.7 2.4 1.6 4.3 3.4 5.7 5.3 1.4 1.9 2.1 4.1 2.1 6.5 0 1.8-.4 3.4-1.3 5-.9 1.5-2.2 2.8-3.9 4-1.8 1.1-3.9 2-6.6 2.6-2.6.6-5.7 1-9.2 1-6 0-11.9-1.1-17.8-3.2-5.9-2.1-11.3-5.3-16.3-9.5Zm-46-68.8H140V109H41v22.7h35.3V233h28.2V131.7Z"
      fill="#FFF"
    />
  </svg>
);

const JavaScriptIcon = (props: IconProps) => (
  <svg viewBox="0 0 256 256" {...props}>
    <rect width="256" height="256" rx="28" fill="#F7DF1E" />
    <path
      d="M67.3 213.9l19.6-11.8c3.8 6.7 7.2 12.4 15.5 12.4 7.9 0 12.9-3.1 12.9-15.1v-81.8h24.1v82.1c0 24.9-14.6 36.3-35.9 36.3-19.2 0-30.4-10-36.2-22.1m85.1-2.6l19.6-11.3c5.2 8.4 11.9 14.6 23.7 14.6 10 0 16.3-5 16.3-11.9 0-8.3-6.5-11.2-17.5-16l-6-2.6c-17.3-7.4-28.8-16.6-28.8-36.2 0-18 13.7-31.7 35.1-31.7 15.2 0 26.2 5.3 34.1 19.2l-18.7 12c-4.1-7.4-8.6-10.3-15.4-10.3-7 0-11.5 4.5-11.5 10.3 0 7.2 4.5 10.1 14.8 14.6l6 2.6c20.4 8.8 31.9 17.7 31.9 37.9 0 21.7-17.1 33.6-40 33.6-22.4 0-36.9-10.7-43.6-24.8"
      fill="#000"
    />
  </svg>
);

const TailwindIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path
      d="M12 6C9.33 6 7.67 7.33 7 10C8 8.67 9.17 8.17 10.5 8.5C11.26 8.69 11.81 9.24 12.41 9.85C13.39 10.85 14.53 12 17 12C19.67 12 21.33 10.67 22 8C21 9.33 19.83 9.83 18.5 9.5C17.74 9.31 17.19 8.76 16.59 8.15C15.61 7.15 14.47 6 12 6ZM7 12C4.33 12 2.67 13.33 2 16C3 14.67 4.17 14.17 5.5 14.5C6.26 14.69 6.81 15.24 7.41 15.85C8.39 16.85 9.53 18 12 18C14.67 18 16.33 16.67 17 14C16 15.33 14.83 15.83 13.5 15.5C12.74 15.31 12.19 14.76 11.59 14.15C10.61 13.15 9.47 12 7 12Z"
      fill="#38BDF8"
    />
  </svg>
);

const NodeIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path
      d="M12 1.85c-.27 0-.55.07-.78.2L3.78 6.35c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l7.44 4.3c.48.27 1.08.27 1.56 0l7.44-4.3c.48-.28.78-.8.78-1.36V7.71c0-.56-.3-1.08-.78-1.36l-7.44-4.3c-.23-.13-.51-.2-.78-.2Z"
      fill="#5FA04E"
    />
    <path
      d="M9.5 8.5h2.2v5.3c0 1.2-.7 1.9-1.9 1.9-.6 0-1.1-.2-1.5-.5l.7-1.1c.2.2.4.3.7.3.4 0 .6-.2.6-.7V8.5h-.8Zm5.1 0c1.4 0 2.3.7 2.4 1.9h-1.4c-.1-.5-.4-.8-1-.8-.6 0-1 .3-1 .7 0 .4.3.6 1.1.8 1.3.3 2.1.7 2.1 1.9 0 1.3-1 2.1-2.5 2.1-1.5 0-2.5-.8-2.6-2h1.4c.1.6.5.9 1.2.9.6 0 1.1-.3 1.1-.8 0-.4-.3-.6-1.2-.8-1.3-.3-2-.7-2-1.9 0-1.2.9-2 2.4-2Z"
      fill="#FFF"
    />
  </svg>
);

const PythonIcon = (props: IconProps) => (
  <svg fill="none" viewBox="16 16 32 32" {...props}>
    <path
      fill="url(#skill-py-a)"
      d="M31.885 16c-8.124 0-7.617 3.523-7.617 3.523l.01 3.65h7.752v1.095H21.197S16 23.678 16 31.876c0 8.196 4.537 7.906 4.537 7.906h2.708v-3.804s-.146-4.537 4.465-4.537h7.688s4.32.07 4.32-4.175v-7.019S40.374 16 31.885 16zm-4.275 2.454a1.394 1.394 0 1 1 0 2.79 1.393 1.393 0 0 1-1.395-1.395c0-.771.624-1.395 1.395-1.395z"
    />
    <path
      fill="url(#skill-py-b)"
      d="M32.115 47.833c8.124 0 7.617-3.523 7.617-3.523l-.01-3.65H31.97v-1.095h10.832S48 40.155 48 31.958c0-8.197-4.537-7.906-4.537-7.906h-2.708v3.803s.146 4.537-4.465 4.537h-7.688s-4.32-.07-4.32 4.175v7.019s-.656 4.247 7.833 4.247zm4.275-2.454a1.393 1.393 0 0 1-1.395-1.395 1.394 1.394 0 1 1 1.395 1.395z"
    />
    <defs>
      <linearGradient
        id="skill-py-a"
        x1="19.075"
        x2="34.898"
        y1="18.782"
        y2="34.658"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#387EB8" />
        <stop offset="1" stopColor="#366994" />
      </linearGradient>
      <linearGradient
        id="skill-py-b"
        x1="28.809"
        x2="45.803"
        y1="28.882"
        y2="45.163"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#FFE052" />
        <stop offset="1" stopColor="#FFC331" />
      </linearGradient>
    </defs>
  </svg>
);

const GoIcon = (props: IconProps) => (
  <svg viewBox="0 0 207 78" {...props}>
    <g fill="#00ADD8" fillRule="evenodd">
      <path d="m16.2 24.1c-.4 0-.5-.2-.3-.5l2.1-2.7c.2-.3.7-.5 1.1-.5h35.7c.4 0 .5.3.3.6l-1.7 2.6c-.2.3-.7.6-1 .6z" />
      <path d="m1.1 33.3c-.4 0-.5-.2-.3-.5l2.1-2.7c.2-.3.7-.5 1.1-.5h45.6c.4 0 .6.3.5.6l-.8 2.4c-.1.4-.5.6-.9.6z" />
      <path d="m25.3 42.5c-.4 0-.5-.3-.3-.6l1.4-2.5c.2-.3.6-.6 1-.6h20c.4 0 .6.3.6.7l-.2 2.4c0 .4-.4.7-.7.7z" />
      <g transform="translate(55)">
        <path d="m74.1 22.3c-6.3 1.6-10.6 2.8-16.8 4.4-1.5.4-1.6.5-2.9-1-1.5-1.7-2.6-2.8-4.7-3.8-6.3-3.1-12.4-2.2-18.1 1.5-6.8 4.4-10.3 10.9-10.2 19 .1 8 5.6 14.6 13.5 15.7 6.8.9 12.5-1.5 17-6.6.9-1.1 1.7-2.3 2.7-3.7-3.6 0-8.1 0-19.3 0-2.1 0-2.6-1.3-1.9-3 1.3-3.1 3.7-8.3 5.1-10.9.3-.6 1-1.6 2.5-1.6h36.4c-.2 2.7-.2 5.4-.6 8.1-1.1 7.2-3.8 13.8-8.2 19.6-7.2 9.5-16.6 15.4-28.5 17-9.8 1.3-18.9-.6-26.9-6.6-7.4-5.6-11.6-13-12.7-22.2-1.3-10.9 1.9-20.7 8.5-29.3 7.1-9.3 16.5-15.2 28-17.3 9.4-1.7 18.4-.6 26.5 4.9 5.3 3.5 9.1 8.3 11.6 14.1.6.9.2 1.4-1 1.7z" />
        <path
          d="m107.2 77.6c-9.1-.2-17.4-2.8-24.4-8.8-5.9-5.1-9.6-11.6-10.8-19.3-1.8-11.3 1.3-21.3 8.1-30.2 7.3-9.6 16.1-14.6 28-16.7 10.2-1.8 19.8-.8 28.5 5.1 7.9 5.4 12.8 12.7 14.1 22.3 1.7 13.5-2.2 24.5-11.5 33.9-6.6 6.7-14.7 10.9-24 12.8-2.7.5-5.4.6-8 .9zm23.8-40.4c-.1-1.3-.1-2.3-.3-3.3-1.8-9.9-10.9-15.5-20.4-13.3-9.3 2.1-15.3 8-17.5 17.4-1.8 7.8 2 15.7 9.2 18.9 5.5 2.4 11 2.1 16.3-.6 7.9-4.1 12.2-10.5 12.7-19.1z"
          fillRule="nonzero"
        />
      </g>
    </g>
  </svg>
);

const JavaIcon = (props: IconProps) => (
  <svg preserveAspectRatio="xMidYMid" viewBox="0 0 256 346" {...props}>
    <path
      d="M83 267s-14 8 9 11c27 3 41 2 71-3 0 0 8 5 19 9-67 29-153-2-99-17M74 230s-15 11 8 13c29 3 52 3 92-4 0 0 6 5 15 8-82 24-173 2-115-17"
      fill="#5382A1"
    />
    <path
      d="M144 166c17 19-4 36-4 36s42-22 22-49c-18-26-32-38 44-82 0 0-119 29-62 95"
      fill="#E76F00"
    />
    <path
      d="M233 295s10 8-10 15c-39 12-163 15-197 0-12-5 11-13 18-14l12-2c-14-9-89 19-38 28 138 22 251-10 215-27M89 190s-63 15-22 21c17 2 51 2 83-1 26-2 52-7 52-7l-16 9c-64 16-187 8-151-9 30-14 54-13 54-13M202 253c64-33 34-66 13-61l-7 2s2-3 6-5c41-14 73 43-14 66l2-2"
      fill="#5382A1"
    />
    <path
      d="M162 0s36 36-34 91c-56 45-12 70 0 99-32-30-56-56-40-80 23-35 89-53 74-110"
      fill="#E76F00"
    />
    <path
      d="M95 345c62 4 158-3 160-32 0 0-4 11-51 20-53 10-119 9-158 2 0 0 8 7 49 10"
      fill="#5382A1"
    />
  </svg>
);

const MongoIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path
      d="M12.5 2C12.1 2.7 11.2 4.3 10 6C8.1 8.7 7.5 11.4 7.8 14.1C8.1 16.8 9.7 18.8 11.5 20V22H12.5V20C14.3 18.8 15.9 16.8 16.2 14.1C16.5 11.4 15.9 8.7 14 6C12.8 4.3 12.6 2.7 12.5 2Z"
      fill="#47A248"
    />
  </svg>
);

const SKILL_ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  TypeScript: TypeScriptIcon,
  JavaScript: JavaScriptIcon,
  React: ReactIcon,
  "Next.js": NextjsIcon,
  "React Native": Smartphone,
  Expo: Smartphone,
  "Tailwind CSS": TailwindIcon,
  NativeWind: TailwindIcon,
  "TanStack Query": Zap,
  Zustand: Layers,
  "HTML/CSS": Globe,
  "Node.js": NodeIcon,
  Express: Server,
  Python: PythonIcon,
  Java: JavaIcon,
  "C / C++": Cpu,
  Go: GoIcon,
  MongoDB: MongoIcon,
  SQLite: Database,
  TypeORM: Database,
  Zod: ShieldCheck,
  "PowerShell / WinRM": Terminal,
  "Active Directory (AD)": ShieldCheck,
  "Rede de Computadores": Network,
  "Infraestrutura de TI": Server,
  "Suporte Técnico": Headset,
  "Manutenção de Computadores": Wrench,
  "Git & GitHub": GitBranch,
  Linux: Terminal,
  Figma: Palette,
  "Liderança e Organização": Users,
};

export function getSkillIcon(
  skillName: string
): ComponentType<{ className?: string }> {
  return SKILL_ICON_MAP[skillName] || Code2;
}
