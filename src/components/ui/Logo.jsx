// import { Fire } from '@gravity-ui/icons';

import { Firewall } from "@gravity-ui/icons";

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Firewall width={20} height={20} className="text-ember" aria-hidden="true" />
      <span className="display text-xl tracking-tight">ShahHouse</span>
    </span>
  );
}
