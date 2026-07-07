import { ChevronLeft } from "lucide-react";

type Props = {
  onBack: () => void;
};

export const BackButton = ({ onBack }: Props) => (
  <button className="icon-button back-button" type="button" onClick={onBack} aria-label="뒤로가기">
    <ChevronLeft size={22} />
  </button>
);
