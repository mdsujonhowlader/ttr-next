import toast from "react-hot-toast";

let toastyFn = null;

export const setToastAlertFunction = (fn) => {
  toastyFn = fn;
};

export const toastify = {
  success: (title, message) => {
    if (toastyFn) return toastyFn("success", title, message);
    toast.success(message ? `${title}: ${message}` : String(title));
  },
  error: (title, message) => {
    if (toastyFn) return toastyFn("error", title, message);
    toast.error(message ? `${title}: ${message}` : String(title));
  },
  info: (title, message) => {
    if (toastyFn) return toastyFn("info", title, message);
    toast(message ? `${title}: ${message}` : String(title));
  },
};
