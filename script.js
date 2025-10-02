document.getElementById("myButton").addEventListener("click", () => {
  const url = "https://dogapi.dog/api/v2/facts?limit=1"; // Replace with your URL

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(
          "something is off, no dog facts for now :( " + response.statusText
        );
      }
      return response.json();
    })
    .then((data) => {
      const bodyContent = data.data[0].attributes.body;
      document.getElementById("jsonOutput").textContent = bodyContent;
      console.log(bodyContent);
    })
    .catch((error) => {
      document.getElementById("jsonOutput").textContent =
        "Error Encoutered : " + error.message;
    });
});
