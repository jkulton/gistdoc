interface AvatarProps {
  src: string;
  login: string;
  size?: number;
}

export default function Avatar({ src, login, size = 20 }: AvatarProps) {
  return (
    <img
      className="avatar"
      src={`${src}${src.includes("?") ? "&" : "?"}s=${size * 2}`}
      alt={`@${login}`}
      width={size}
      height={size}
    />
  );
}
