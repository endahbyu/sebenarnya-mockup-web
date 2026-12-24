import { asset } from "@/lib/asset";

export function Icon({ name, size = 16, className }: { name: string; size?: number; className?: string }) {
  return <img className={className} src={asset(`icons/${name}.svg`)} alt="" width={size} height={size} />;
}
