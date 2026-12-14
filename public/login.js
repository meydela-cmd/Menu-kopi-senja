document.getElementById("form").addEventListener("submit", async e => {
  e.preventDefault();
  const galat = document.getElementById("galat");
  galat.textContent = "";
  const f = new FormData(e.target);
  try {
    const res = await fetch("/api/login", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ username: f.get("username"), password: f.get("password") }),
    });
    if (res.ok) return (location.href = "/");
    galat.textContent = (await res.json()).error || "Gagal masuk";
  } catch { galat.textContent = "Tidak bisa terhubung ke server"; }
});
