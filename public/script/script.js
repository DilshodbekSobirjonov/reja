const addButton = document.querySelector(".addButton");
const addInput = document.querySelector("#submitInputs");
const submitForm = document.querySelector("#submitForm");
const planContainer = document.querySelector(".plan-container");

submitForm.addEventListener("submit", (e) => {
  e.preventDefault();
  planContainer.classList.remove("animate-plan");
  function itemTempelate(item) {
    return `
             
             <tr class="plan animate-plan" data-id="${item._id}">
                    <td class="plan-text">
                        <input type="text" class="editable-input" value=" ${item.plan} " readonly />
                    </td>
                    <td>
                         <div class="button edit">edit</div>
                         <div class="button confirm" data-id="${item._id}" style="display: none;">confirm</div>
                    </td>
                    <td><div class="button delete" data-id="${item._id}">delete</div></td>
                </tr>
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
  // 1. Safe click checks only (these return null without crashing)
  const deleteAll = e.target.closest(".delete-all");
  const planRow = e.target.closest(".plan");
  const deleteBtn = e.target.closest(".delete");
  const editButton = e.target.closest(".edit");
  const confirmButton = e.target.closest(".confirm");

  // 2. Handle each action independently
  if (deleteAll) {
    axios
      .post("/delete-all", { deleteAll: true })
      .then(() => {
        document.querySelectorAll(".plan").forEach((row) => row.remove());
        alert('hamma narsa ochirildi')
      })
      .catch((err) => {
        console.error("Delete all failed:", err);
      });
  } else if (editButton) {
    const editInput = planRow.querySelector(".plan-text > input");

    editButton.style.display = "none";
    planRow.querySelector(".confirm").style.display = "flex";
    editInput.removeAttribute("readonly");
    editInput.classList.add("active-input");
    editInput.focus();
  } else if (confirmButton) {
    const editInput = planRow.querySelector(".plan-text > input");
    const id = planRow.dataset.id;

    confirmButton.style.display = "none";
    planRow.querySelector(".edit").style.display = "flex";
    editInput.setAttribute("readonly", "");
    editInput.classList.remove("active-input");

    axios
      .post("/update-item", { id, plan: editInput.value })
      .catch((err) => {
        console.error("Update failed:", err);
      });
  } else if (deleteBtn) {
    const id = planRow.dataset.id;
    planRow.classList.add("delete-animation");

    axios
      .post("/delete-item", { id })
      .then(() => {
        setTimeout(() => {
          planRow.remove();
        }, 1000);
      })
      .catch((err) => {
        console.error("Delete failed:", err);
      });
  }
});
