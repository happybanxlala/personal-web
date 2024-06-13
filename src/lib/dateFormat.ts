import moment from "moment-timezone";

/*
 * date-fns.js also supports date format, but the format is not consistent
 */

const timeZone = "Asia/Hong_Kong";

//iso8601 to YYYY-MM-DD
export const formatDate = (isoString?: string) => {
  if (isoString && isoString !== "")
    return moment.tz(isoString, timeZone).format("YYYY年M月D日");
  else 
    return undefined;
};

