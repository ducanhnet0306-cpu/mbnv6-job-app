/* eslint-disable react-hooks/rules-of-hooks */
import { useEffect, useState } from "react";
import { Constant, Resources } from "resources";

export const isBrowser = typeof window !== "undefined";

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

export const convertObjectToParamSpecial = p => {
  let arr = [
    "category_id",
    "subcategory_id",
    "property_type",
    "property_subtype",
    "job_type",
    "brand_id",
    "city_id",
    "district_id"
  ];
  let str = "";
  if (p) {
    arr.forEach(e => {
      if (p[e]) str += `&${e}=${p[e].id}`;
    });
  }
  return str;
};

export const convertObjectToParamByID = records => {
  const keysRecord = Object.keys(records);
  if (keysRecord.length) {
    return keysRecord.map(key => `${key}=${records[key].id ?? ""}`).join("&");
  }
  return "";
};

export const convertObjectToParamSeo = query => {
  let array = [
    "category_id",
    "subcategory_id",
    "city_id",
    "district_id",
    "ward_id",
    "street_id",
    "project_id",
    "property_type",
    "property_subtype",
    "job_type",
    "job_types",
    "brand_id",
    "model_id",
    "tag_id"
  ];
  let str = "";

  const keysQuery = Object.keys(query);
  if (keysQuery.length > 0) {
    let count = 0;
    array.forEach(element => {
      if (query[element]) {
        str +=
          count == 0
            ? `${element}=${query[element]}`
            : `&${element}=${query[element]}`;
        count++;
      }
    });
    return str;
  }
  return "";
};

export const convertQueryToParam = query => {
  delete query["cat"];
  delete query["sub"];
  let str = "";
  const keysQuery = Object.keys(query);
  if (keysQuery.length > 0) {
    for (const key in query) {
      if (key == "q") {
        str += `&${key}=${encodeURI(query[key])}`;
      } else {
        str += `&${key}=${query[key]}`;
      }
    }
    return str;
  } else return "";
};

export const numberWithDots = x => {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

/** Get cover của bài đăng, nếu k tồn tại sẽ lấy cover mặc định. */
export const extraListingCover = item => {
  if (!item) return "";

  let cover =
    Resources.images.staticUrl +
    `/images/default/category-${item.category_id}.png`;
  if (item.covers?.length > 0) {
    cover = item.covers[0];
  }
  return cover;
};

export const convertToObjectDefault = (object, remove) => {
  let temp = {};
  const listField = [
    "city_id",
    "category_id",
    "subcategory_id",
    "district_id",
    "property_type",
    "property_subtype",
    "job_type",
    "brand_id",
    "offset",
    "price",
    "model_id"
  ];
  listField.forEach(field => {
    if (!remove.includes(field) && object[field]) {
      temp[field] = object[field];
    }
  });

  return temp;
};

export const copyPhone = el => {
  const textArea = document.createElement("textarea");
  textArea.value = el.textContent;
  document.body.appendChild(textArea);
  textArea.select();
  document.execCommand("Copy");
  textArea.remove();
};
