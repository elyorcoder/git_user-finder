const div = document.querySelector(".cards");
const block = document.querySelector(".card2");
const load = document.querySelector(".load");
const search = document.querySelector(".search");
const getM = async (api) => {
  const request = await axios.get(api);
  show(request);
};
const getD = async (api) => {
  const request = await axios.get(api);
  showD(request);
};
load.innerHTML = "";
search.addEventListener("change", (e) => {
  const inputValue = search.value.trim();
  load.innerHTML = "Loading . . . . .";
  getM(`https://api.github.com/users/${inputValue}`);
  getD(`https://api.github.com/users/${inputValue}/repos`);
});
function showD(item) {
  console.log(item);
  if (item.data.length != 0) {
    const data = item.data;
    console.log(data);
    load.innerHTML = "";
    div.innerHTML += `
      <div class="card">
        <p class="p2">Repositories: </p>
      </div>
        `;
    data.map((item, index) => {

      div.innerHTML += `
      <div class="card">
        <div class="mini">
          <h2 class="p2">Name: ${item.name}</h2>
          <p class="p">Created-Date: ${item.created_at.slice(0, 10)}</p>
        </div>
      </div>
        `;
    });
  } else {
    load.innerHTML = "";
    div.innerHTML = "git hub user topilmadi";
  }
}

function show(item) {
  div.innerHTML = "";
  console.log(item);
  if (item.data) {
    const data = item.data;
    console.log(data);
    load.innerHTML = "";
    div.innerHTML += `
      <div class="card">
        <img width="120" src="${data.avatar_url}" alt="" />
        <div class="mini">
          <h2 class="p2">User-name: ${data.login}</h2>
          <p class="p">Repositories: ${data.public_repos}</p>
          <p class="p">Created-Date: ${data.created_at.slice(0, 10)}</p>
        </div>
      </div>
        `;
  } else {
    load.innerHTML = "";
    div.innerHTML = "git hub user topilmadi";
  }
}
