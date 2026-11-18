// Shared Server Action result helpers. `msg` is kept alongside `error`
// because existing clients read either key.
export const unauthorized = () => ({
  success: false,
  error: "Unauthorized",
  msg: "Unauthorized",
});

export const failed = (message = "Something went wrong") => ({
  success: false,
  error: message,
  msg: message,
});

export const notFound = (message = "Not found") => failed(message);
