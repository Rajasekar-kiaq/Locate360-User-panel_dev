const base = "/";

export const routePath = {
  auth: {
    loginpage: base + "loginpage",
    verifyotp: base + "verifyotp",
  },
  app: {
    mainlayout: base,
    dashboard: base + "dashboard",
    fromourblog: base + "fromourblog",
    blog: base + "blog/:id",
    placesoverview: base + "placesoverview",
    flightbooking: base + "flightbooking",
  },
};
