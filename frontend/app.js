const API = "/api";
const app = document.getElementById("app");
let currentPage = "dashboard";
let editingTaskId = null;

document.querySelectorAll("nav button").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("nav button").forEach(x => x.classList.remove("active"));
  btn.classList.add("active"); render(btn.dataset.page);
}));

async function api(path, options={}) {
  const response = await fetch(API + path, {headers:{"Content-Type":"application/json"}, ...options});
  const body = await response.json();
  if (!response.ok) throw new Error(body.message || "Request gagal");
  return body;
}
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function title(t){document.getElementById("page-title").textContent=t;}
async function render(page=currentPage){
  currentPage=page;
  try {
    if(page==="dashboard") return dashboard();
    if(page==="tasks") return tasks();
    if(page==="courses") return simpleCrud("courses","mata-kuliah","Course Management");
    if(page==="categories") return simpleCrud("categories","kategori-tugas","Category Management");
    if(page==="profile") return profile();
  } catch(e){app.innerHTML=`<div class="card">Terjadi kesalahan: ${esc(e.message)}</div>`;}
}
async function dashboard(){
  title("Dashboard"); const d=await api("/dashboard");
  app.innerHTML=`<div class="grid">
    ${metric("Total Assignments",d.total_tugas)}${metric("To Do",d.belum_dikerjakan)}
    ${metric("In Progress",d.sedang_dikerjakan)}${metric("Completed",d.selesai)}
    </div><div class="card"><h3>Recent Assignments</h3>${d.tugas_terbaru.map(t=>`<p>${esc(t.judul)} <span class="status">${esc(t.status)}</span></p>`).join("") || "Belum ada tugas."}</div>`;
}
function metric(label,value){return `<div class="card"><div class="muted">${label}</div><div class="metric">${value}</div></div>`;}
async function tasks(){
  title("Task Management"); const rows=await api("/tugas-lengkap");
  const courses=await api("/mata-kuliah"), cats=await api("/kategori-tugas");
  app.innerHTML=`<div class="card"><h3>${editingTaskId?"Edit":"Add"} Assignment</h3>
    <form id="task-form" class="form-grid">
      <input name="judul" placeholder="Task title" required>
      <input name="deskripsi" placeholder="Description">
      <select name="mata_kuliah_id">${courses.map(x=>`<option value="${x.mata_kuliah_id}">${esc(x.nama_mata_kuliah)}</option>`).join("")}</select>
      <select name="kategori_id">${cats.map(x=>`<option value="${x.kategori_id}">${esc(x.nama_kategori)}</option>`).join("")}</select>
      <input name="deadline" type="datetime-local" required>
      <select name="status"><option>Belum Dikerjakan</option><option>Sedang Dikerjakan</option><option>Selesai</option></select>
      <button class="primary" type="submit">Save Assignment</button>
      <button class="secondary" type="button" id="cancel-edit">Reset</button>
    </form></div>
    <div class="toolbar"><input id="search" placeholder="Search task title..."><select id="filter"><option value="">All status</option><option>Belum Dikerjakan</option><option>Sedang Dikerjakan</option><option>Selesai</option></select></div>
    <div class="card"><table><thead><tr><th>Assignment</th><th>Course</th><th>Category</th><th>Deadline</th><th>Status</th><th>Action</th></tr></thead><tbody id="task-rows"></tbody></table></div>`;
  const form=document.getElementById("task-form");
  const draw=()=>{const q=document.getElementById("search").value.toLowerCase(), f=document.getElementById("filter").value;
    document.getElementById("task-rows").innerHTML=rows.filter(t=>t.judul.toLowerCase().includes(q)&&(!f||t.status===f)).map(t=>
      `<tr><td>${esc(t.judul)}</td><td>${esc(t.nama_mata_kuliah||"-")}</td><td>${esc(t.nama_kategori||"-")}</td><td>${esc(t.deadline)}</td><td><span class="status">${esc(t.status)}</span></td><td><button class="secondary" onclick="editTask(${t.tugas_id})">Edit</button> <button class="danger" onclick="deleteTask(${t.tugas_id})">Delete</button></td></tr>`).join("");};
  draw(); document.getElementById("search").oninput=draw; document.getElementById("filter").onchange=draw;
  document.getElementById("cancel-edit").onclick=()=>{editingTaskId=null;form.reset();};
  form.onsubmit=async e=>{e.preventDefault();const fd=new FormData(form);const payload=Object.fromEntries(fd.entries());
    payload.mahasiswa_id=1;payload.mata_kuliah_id=Number(payload.mata_kuliah_id);payload.kategori_id=Number(payload.kategori_id);
    payload.tanggal_dibuat=new Date().toISOString().slice(0,10);
    try{await api(editingTaskId?`/tugas/${editingTaskId}`:"/tugas",{method:editingTaskId?"PUT":"POST",body:JSON.stringify(payload)});editingTaskId=null;await tasks();}catch(e){alert(e.message);}
  };
  window._taskRows=rows;
}
window.editTask=async id=>{const t=await api(`/tugas/${id}`);editingTaskId=id;await tasks();const f=document.getElementById("task-form");
  Object.entries(t).forEach(([k,v])=>{if(f.elements[k])f.elements[k].value=v;});};
window.deleteTask=async id=>{if(confirm("Hapus tugas ini?")){await api(`/tugas/${id}`,{method:"DELETE"});tasks();}};
async function simpleCrud(page,endpoint,heading){
  title(heading);const rows=await api("/"+endpoint);
  const isCourse=endpoint==="mata-kuliah";
  const fields=isCourse?[["kode_mata_kuliah","Course Code"],["nama_mata_kuliah","Course Name"],["dosen_pengampu","Lecturer"]]:[["nama_kategori","Category Name"],["deskripsi_kategori","Description"]];
  app.innerHTML=`<div class="card"><h3>Add ${isCourse?"Course":"Category"}</h3><form id="simple-form" class="toolbar">${fields.map(([n,l])=>`<input name="${n}" placeholder="${l}" required>`).join("")}<button class="primary">Add</button></form></div>
  <div class="card"><table><thead><tr>${fields.map(x=>`<th>${x[1]}</th>`).join("")}<th>Action</th></tr></thead><tbody>${rows.map(r=>`<tr>${fields.map(([n])=>`<td>${esc(r[n])}</td>`).join("")}<td><button class="danger" onclick="removeSimple('${endpoint}',${r[isCourse?'mata_kuliah_id':'kategori_id']})">Delete</button></td></tr>`).join("")}</tbody></table></div>`;
  document.getElementById("simple-form").onsubmit=async e=>{e.preventDefault();const payload=Object.fromEntries(new FormData(e.target).entries());await api("/"+endpoint,{method:"POST",body:JSON.stringify(payload)});render(page);};
}
window.removeSimple=async(endpoint,id)=>{if(confirm("Hapus data?")){await api(`/${endpoint}/${id}`,{method:"DELETE"});render(currentPage);}};
async function profile(){
  title("Profile");const users=await api("/mahasiswa"),u=users[0];
  app.innerHTML=`<div class="card"><h3>Student Profile</h3><form id="profile-form" class="form-grid">
    <input name="nama" value="${esc(u.nama)}" placeholder="Full name"><input name="NIM" value="${esc(u.NIM)}" placeholder="Student ID">
    <input name="email" value="${esc(u.email)}" placeholder="University email"><button class="primary">Update Profile</button></form></div>`;
  document.getElementById("profile-form").onsubmit=async e=>{e.preventDefault();const payload=Object.fromEntries(new FormData(e.target).entries());await api(`/mahasiswa/${u.mahasiswa_id}`,{method:"PUT",body:JSON.stringify(payload)});alert("Profile updated");};
}
render();
