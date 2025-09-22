document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await axios.get("http://localhost:3000/appointment");
    for (let i = 0; i < res.data.length; i++) {
      displayUserOnScreen(res.data[i]);
    }
  } catch (err) {
    console.log(err);
  }
});

async function handleFormSubmit(event) {
  try {
    event.preventDefault();
    console.log("handle form subnmit called");
    const userDetails = {
      username: event.target.username.value,
      email: event.target.email.value,
      phone: event.target.phone.value,
    };
    const response = await axios.post(
      "http://localhost:3000/appointment",
      userDetails
    );
    console.log(response);
    displayUserOnScreen(response.data);
    event.target.reset();
  } catch (err) {
    console.log(err);
  }
}

function displayUserOnScreen(userDetails) {
  const userItem = document.createElement("li");
  userItem.appendChild(
    document.createTextNode(
      `${userDetails.username} - ${userDetails.email} - ${userDetails.phone}`
    )
  );

  const deleteBtn = document.createElement("button");
  deleteBtn.appendChild(document.createTextNode("Delete"));
  userItem.appendChild(deleteBtn);

  const editBtn = document.createElement("button");
  editBtn.appendChild(document.createTextNode("Edit"));
  userItem.appendChild(editBtn);

  const userList = document.querySelector("ul");
  userList.appendChild(userItem);

  deleteBtn.addEventListener("click", () => {
    deleteProductData(userDetails.id, userItem);
  });

  // editBtn.addEventListener("click", function (event) {
  //   userList.removeChild(event.target.parentElement);
  //   localStorage.removeItem(userDetails.email);
  //   document.getElementById("username").value = userDetails.username;
  //   document.getElementById("email").value = userDetails.email;
  //   document.getElementById("phone").value = userDetails.phone;
  // });
}
async function deleteProductData(id, li) {
  try {
    await axios.delete(`http://localhost:3000/appointment/${id}`);

    li.remove();
  } catch (err) {
    console.log(err);
  }
}
// Do not touch code below
module.exports = handleFormSubmit;
