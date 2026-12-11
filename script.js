const addButton = document.querySelector(".addButton");
const addInput = document.querySelector("#submitInputs");
const submitForm = document.querySelector("#submitForm");
const planContainer = document.querySelector(".plan-container");

submitForm.addEventListener("submit", (e) => {
  e.preventDefault();
  planContainer.classList.remove("animate-plan");
  function itemTempelate(item) {
    return `

                <tr class="plan" data-id="${item._id}">s
                    <td class="plan-text">
                        <input type="text" class="editable-input" value="${item.plan}" readonly />
                    </td>
                    <td><div class="button edit">edit</div></td>
                    <td>
                        <div class="button delete" data-id="${item._id}" >delete</div>
                        <div class="button confirm" data-id="${item._id}" style="display: none;">confirm</div>
                    </td>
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


console.log("MY JS FILE IS LOADED");

document.addEventListener("click", () => {
  console.log("DOCUMENT CLICK DETECTED");
});