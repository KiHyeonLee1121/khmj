import { FormEvent, useState } from "react";
import { BackButton } from "../components/BackButton";
import { acceptUser, verifyIdentity } from "../services/setupService";
import { writeSession } from "../services/localStorageService";
import type { CoupleUser } from "../types/user";

type Props = {
  currentUser: CoupleUser;
  onAccepted: () => void;
  onBack: () => void;
};

export const IdentityCheckPage = ({ currentUser, onAccepted, onBack }: Props) => {
  const [birthDate, setBirthDate] = useState("");
  const [anniversaryDate, setAnniversaryDate] = useState("");
  const [partnerBirthDate, setPartnerBirthDate] = useState("");
  const [error, setError] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const verified = verifyIdentity(currentUser, { birthDate, anniversaryDate, partnerBirthDate });
    if (!verified) {
      setError("입력한 날짜가 맞지 않아요. 설정된 확인값을 다시 확인해주세요.");
      return;
    }

    await acceptUser(currentUser.id);
    writeSession({ selectedUser: currentUser.id, accepted: true });
    onAccepted();
  };

  return (
    <section className="screen fade-in">
      <BackButton onBack={onBack} />
      <div className="screen-heading">
        <p>{currentUser.name} 확인</p>
        <h1>딱 우리만 들어오는 문</h1>
      </div>
      <form className="form-card" onSubmit={submit}>
        <label>
          본인 생년월일
          <input type="date" value={birthDate} onChange={(event) => setBirthDate(event.target.value)} required />
        </label>
        <label>
          사귄 날짜
          <input type="date" value={anniversaryDate} onChange={(event) => setAnniversaryDate(event.target.value)} required />
        </label>
        <label>
          상대방 생일
          <input type="date" value={partnerBirthDate} onChange={(event) => setPartnerBirthDate(event.target.value)} required />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-button" type="submit">
          Accept
        </button>
      </form>
    </section>
  );
};
