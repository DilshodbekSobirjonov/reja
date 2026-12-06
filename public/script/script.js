const addButton = document.querySelector(".addButton");
const addInput = document.querySelector("#submitInputs");
const submitForm = document.querySelector("#submitForm");
const planContainer = document.querySelector(".plan-container");

submitForm.addEventListener("submit", (e) => {
  e.preventDefault();

  function itemTempelate(item) {
    return `
            
             <div class="plan" data-id="${item._id}">
                    <div class="plan-text">
                        <input type="text" class="editable-input" value=" ${item.plan} " readonly />
                    </div>
                    <div class="button edit">edit</div>
                    <div class="button delete">delete</div>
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
