import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { set } from "../feature/userSlice";
export default function Week34() {
  const user = useSelector((state: RootState) => state.user.value);
  const dispatch = useDispatch();
  return (
    <>
      <h1>currunt User {user}</h1>

      <input
        value={user || ""}
        type="text"
        onChange={(e) => dispatch(set(e.target.value))}
      />
    </>
  );
}
