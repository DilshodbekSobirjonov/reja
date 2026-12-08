const addButton = document.querySelector(".addButton");
const addInput = document.querySelector("#submitInputs");
const submitForm = document.querySelector("#submitForm");
const planContainer = document.querySelector(".plan-container");

submitForm.addEventListener("submit", (e) => {
  e.preventDefault();
  planContainer.classList.remove("animate-plan");
  function itemTempelate(item) {
    return `
             
             <div class="plan animate-plan" data-id="${item._id}">
                    <div class="plan-text">
                        <input type="text" class="editable-input" value=" ${item.plan} " readonly />
                    </div>
                    <div class="button edit">edit</div>
                    <div class="button delete" data-id="${item._id}">delete</div>
                </div>
        `;
  }

  axios
    .post("/add-plan", { plan: addInput.value })
    .then((response) => {
      planContainer.insertAdjacentHTML(
        "beforeend",
        itemTempelate(response.data),
      );
    })
    .catch((err) => {
      console.log(err);
    });
});

document.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".delete");
  if (!deleteBtn) return;

  const planItem = deleteBtn.closest(".plan");
  const id = planItem.dataset.id;
  planItem.classList.add("delete-animation");

  axios
    .post("/delete-item", { id })
    .then(() => {
      setTimeout(() => {
        planItem.remove()
      }, 1000);
    })
    .catch((err, res) => {
      console.error("Delete failed:", err);
    });
});
