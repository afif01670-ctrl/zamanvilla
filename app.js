const LABELS = { available: "Available", unconfirmed: "To be confirmed", rented: "Rented" };

const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  kids.forEach((k) => n.append(k));
  return n;
};

fetch("rooms.json")
  .then((r) => r.json())
  .then((data) => {
    document.getElementById("site-title").textContent = data.title;

    const list = document.getElementById("rooms");
    list.replaceChildren();
    data.rooms.filter((r) => !r.hidden).forEach((room) => {
      const photos = el("div", { className: "photos" },
        ...(room.images || []).map((src) => el("img", { src, alt: room.name, loading: "lazy" })));
      const body = el("div", { className: "body" },
        el("span", { className: `badge ${room.status}`, textContent: LABELS[room.status] || room.status }),
        el("h3", { textContent: `${room.name} – ${room.bedrooms} bed` }),
        el("p", { className: "rent", textContent: `${room.rent.toLocaleString()} tk / month` }),
        el("p", { textContent: `Available from ${room.availableFrom}` }),
        el("p", { textContent: room.details }));
      list.append(el("article", { className: "card" }, photos, body));
    });

    const contact = document.getElementById("contact");
    contact.replaceChildren();
    if (data.whatsapp) contact.append(el("a", { className: "btn", href: `https://wa.me/${data.whatsapp}`, textContent: "WhatsApp" }));
    if (data.phone) contact.append(el("a", { className: "btn", href: `tel:${data.phone}`, textContent: "Call" }));
  })
  .catch(() => { document.getElementById("rooms").textContent = "Could not load rooms."; });
