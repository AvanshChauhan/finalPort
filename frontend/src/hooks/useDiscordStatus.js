import usePresence from "./usePresence";

const useDiscordStatus = () => {
  return usePresence().status;
};

export default useDiscordStatus;
