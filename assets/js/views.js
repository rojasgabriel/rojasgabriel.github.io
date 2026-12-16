if (location.origin === "https://rojasgabriel.com") {
  const page = location.pathname.replace(/^\/|\/$/g, "") || "home";
  if (["home", "research", "publications", "cv", "friends", "contact"].includes(page)) {
    fetch("https://views.rojasgabriel.com/" + page, {
      method: "POST",
      mode: "no-cors",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
    }).catch(() => {});
  }
}
