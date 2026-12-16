if (location.origin === "https://rojasgabriel.com" && !navigator.webdriver) {
  const page = location.pathname.replace(/^\/|\/$/g, "") || "home";
  if (["home", "research", "publications", "cv", "friends", "contact"].includes(page)) {
    // only the referring site's hostname is sent; moves within this site send nothing
    let query = "?r=";
    try {
      const host = new URL(document.referrer).hostname.replace(/^www\./, "");
      query = host === "rojasgabriel.com" ? "" : query + host;
    } catch (e) {}
    fetch("https://views.rojasgabriel.com/" + page + query, {
      method: "POST",
      mode: "no-cors",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
    }).catch(() => {});
  }
}
