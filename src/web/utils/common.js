/* eslint-disable react-hooks/rules-of-hooks */
import { useEffect, useState } from "react";
import { Constant } from "resources";

export const bodyOverflow = active => {
  if (active) {
    document.body.style.setProperty("overflow", "hidden");
    if (
      window.innerWidth > Constant.layout.width.lg &&
      document.body.scrollHeight > document.documentElement.clientHeight
    ) {
      document.body.style.setProperty("padding-right", "18px");
    }
  } else {
    document.body.removeAttribute("style");
  }
};

export const convertObjectToParam = records => {
  const keys = Object.keys(records);
  if (keys.length) {
    return keys
      .map(key =>
        records[key] && typeof records[key] == "object" && records[key].max
          ? `${key}=${records[key].min}-${records[key].max}`
          : `${key}=${encodeURIComponent(records[key])}`
      )
      .join("&");
  }
  return "";
};

export const convertObjectToObjectByID = records => {
  if (records) {
    const keysRecord = Object.keys(records);
    if (keysRecord.length) {
      let temp = { ...records };
      for (var key in records) {
        if ("id" in records[key]) {
          temp[key] = records[key].id;
        } else if ("max" in records[key]) {
          temp[key] = { max: records[key].max, min: records[key].min };
        } else if ("ids" in records[key]) {
          temp[key] = [...records[key].ids.split(",").map(Number)];
        } else if (key == "q") {
          temp[key] = records[key].value;
        }
      }
      return temp;
    }
  }
  return {};
};

export const handleOutSideClickMenu = (el, initialState) => {
  const [isActive, setIsActive] = useState(initialState);

  useEffect(() => {
    const onClick = e => {
      if (el.current && !el.current.contains(e.target)) {
        setIsActive(!isActive);
      }
    };

    if (isActive) {
      window.addEventListener("click", onClick);
    }

    return () => {
      window.removeEventListener("click", onClick);
    };
  }, [isActive, el]);

  return [isActive, setIsActive];
};

export const getHash = hashStr => {
  let hash = {};
  const hashIndex = hashStr.indexOf("#");
  if (hashIndex >= 0) {
    let hashClean = hashStr.substring(hashStr.indexOf("#")).replace("#", "");
    if (hashClean) {
      let items = hashClean.split("&");
      items.forEach(item => {
        const splits = item.split("=");
        hash[splits[0]] = splits[1];
      });
    }
  }
  return hash;
};

export const numberWithDots = x => {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};
