import moment from "moment-timezone";

const timeZone = "Asia/Hong_Kong";

export const formatDate = (isoString?: string) => {
  if (isoString && isoString !== "")
    return moment.tz(isoString, timeZone).format("YYYY年M月D日");
  else 
    return undefined;
};
