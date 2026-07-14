import Image from "next/image";

// Composants atomiques
function Avatar({ src, alt }: { src: string; alt: string }) {
  return (
    <Image src={src} alt={alt} className="w-10 h-10 rounded-full object-cover" />
  );
}

function UserName({ name }: { name: string }) {
  return <p className="font-semibold text-gray-900">{name}</p>;
}

function UserRole({ role }: { role: string }) {
  return <p className="text-sm text-gray-500">{role}</p>;
}

// Composant composite
function UserCard({
  name,
  role,
  avatarSrc,
}: {
  name: string;
  role: string;
  avatarSrc: string;
}) {
  return (
    <div className="flex items-center gap-3 p-4 border rounded-lg">
      <Avatar src={avatarSrc} alt={name} />
      <div>
        <UserName name={name} />
        <UserRole role={role} />
      </div>
    </div>
  );
}

// Page finale
export default function TeamPage() {
  return (
    <div className="space-y-4">
      <UserCard name="Jean Dupont" role="Développeur" avatarSrc="/jean.jpg" />
      <UserCard name="Marie Martin" role="Designer" avatarSrc="/marie.jpg" />
    </div>
  );
}
