const list = document.getElementById("list");
const API = "https://69f893fff7044aa0103e134b.mockapi.io/pc";

async function getData() {
  try {
    let response = await fetch(API);
    let data = await response.json();
    list.innerHTML = "";

    data.forEach((pc) => {
      const div = document.createElement("div");
      div.className = "users";
      div.innerHTML = `
        <div class="cont">
          <div class='box'>
            <h2>📱 ${pc.name}</h2>
            <img class="img" src='${pc.avatar}' />
            <p> Inch: ${pc.inch} |  RAM: ${pc.memory}</p>
            <p> SSD: ${pc.ssd}GB |  СPU: ${pc.gpu}</p>
            <p> Cycles: ${pc.cycle} |  Price: $${pc.price}</p>
          </div>
          <div class='box2'>
            <button class="btn1" onclick="editData('${pc.id}')">✏️</button>
            <button class="btn1" onclick="deleteData('${pc.id}')">🗑️</button>
          </div>
        </div>`;
      list.appendChild(div);
    });
  } catch (err) {
    console.error("Xatolik:", err);
  }
}
getData();

async function postData() {
  const fields = ["name", "inch", "memory", "ssd", "gpu", "cycle", "price"];
  const data = {};

  for (let field of fields) {
    const val = document.getElementById(field).value;
    if (!val) {
      alert(`To'ldiring: ${field}`);
      return;
    }
    data[field] = val;
  }

  await fetch(API, {
    method: "POST",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify(data),
  });

  fields.forEach((f) => (document.getElementById(f).value = ""));
  await getData();
}

async function editData(id) {
  let res = await fetch(`${API}/${id}`);
  let curr = await res.json();

  const name = prompt("Model nomi:", curr.name);
  const inch = prompt("Ekran o'lchami (inch):", curr.inch);
  const memory = prompt("Operativka (RAM):", curr.memory);
  const ssd = prompt("SSD hajmi:", curr.ssd);
  const gpu = prompt("Protsesor:", curr.gpu);
  const cycle = prompt("Batareya sikli:", curr.cycle);
  const price = prompt("Narxi ($):", curr.price);

  if (!name || !price) return;

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-type": "application/json" },
    body: JSON.stringify({ name, inch, memory, ssd, gpu, cycle, price }),
  });

  await getData();
}

async function deleteData(id) {
  if (confirm("O'chirib tashlaysizmi?")) {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    await getData();
  }
}