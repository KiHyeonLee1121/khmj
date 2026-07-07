import type { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
};

export const DashboardCard = ({ title, description, icon: Icon, onClick }: Props) => (
  <button className="dashboard-card" type="button" onClick={onClick}>
    <span className="dashboard-card__icon">
      <Icon size={22} />
    </span>
    <span>
      <strong>{title}</strong>
      <small>{description}</small>
    </span>
  </button>
);
