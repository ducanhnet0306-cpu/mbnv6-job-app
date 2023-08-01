import { useAppContext } from "@/context";
import { useEffect } from "react";

export const favoritesAll = () => {
  const {
    state: {
      user: { authorized }
    },
    dispatch
  } = useAppContext();

  useEffect(() => {
    if (authorized) {
      //dispatch({ type: favoritesAction.all.REQUEST, auth: authorized });
    }
  }, [authorized]);
};
