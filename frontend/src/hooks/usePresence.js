import { useContext } from "react";
import { PresenceContext } from "../presenceContext";

const usePresence = () => useContext(PresenceContext);

export default usePresence;
