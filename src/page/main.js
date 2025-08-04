const labelSelector = document.querySelector("#labels");
const image = document.querySelector("#image-preview");
const inputs = document.querySelector(`#inputs`);

document.addEventListener("DOMContentLoaded", async () => {
  const response = await fetch("/list");
  const data = await response.json();
  const labels = data ?? [];
  const labelNames = labels.map((label) => label.labelName);
  populateLabelSelector(labelSelector, labelNames);

  labelSelector.addEventListener("change", () =>
    handleLabelChange({ labels, labelSelector, image, inputs })
  );

  // Optionally, trigger initial label selection if needed
  // if (labelSelector.value) {
  //   handleLabelChange({ labels, labelSelector, image, inputs });
  // }
});

// Utility to create a labeled text input
function createTextInput(field) {
  const inputDiv = document.createElement("div");
  inputDiv.className = "input";

  const label = document.createElement("label");
  label.setAttribute("for", field.name);
  label.textContent = field.label;

  const input = document.createElement("input");
  input.type = "text";
  input.id = field.name;
  if (field.defaultValue) {
    input.value = field.defaultValue;
  }
  input.placeholder = field.placeholder ?? "";
  input.className = "form-control label-input";

  inputDiv.appendChild(label);
  inputDiv.appendChild(input);
  return inputDiv;
}

function createImageInput(field) {
  const inputDiv = document.createElement("div");
  inputDiv.className = "input";

  const label = document.createElement("label");
  label.setAttribute("for", field.name);
  label.textContent = field.label;

  const input = document.createElement("input");
  input.type = "hidden";
  input.id = field.name;
  if (field.defaultValue) {
    input.value = field.defaultValue;
  }
  input.placeholder = field.placeholder ?? "";
  input.className = "form-control label-input";

  const fileUpload = document.createElement("input");
  fileUpload.type = "file";
  fileUpload.id = field.name;
  fileUpload.accept = "image/*";
  fileUpload.className = "form-control";
  fileUpload.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      const res = fetch(
        "https://europe-west3-bottle-stickers.cloudfunctions.net/bottlesticker-upload",
        {
          method: "POST",
          body: formData,
        }
      )
        .then((res) => {
          if (!res.ok) {
            throw new Error("Failed to upload file");
          }
          return res;
        })
        .then((res) => res.json())
        .then((data) => {
          const imageUrl = data.response[0]?.path;
          if (imageUrl) {
            input.value = imageUrl;
            updateImagePreview(labelSelector.value, document.querySelectorAll(".label-input"), image);
          }
          console.log("File uploaded successfully:", data);
          // Update the image preview or handle the response as needed
        });
    }
  });

  inputDiv.appendChild(label);
  inputDiv.appendChild(input);
  inputDiv.appendChild(fileUpload);
  return inputDiv;
}

// Utility to create a labeled text input
function createOptionInput(field) {
  const inputDiv = document.createElement("div");
  inputDiv.className = "input";

  const label = document.createElement("label");
  label.setAttribute("for", field.name);
  label.textContent = field.label;

  const select = document.createElement("select");
  select.id = field.name;
  select.className = "form-control label-input";

  field.options.forEach((option) => {
    const opt = document.createElement("option");
    opt.value = option.value;
    opt.textContent = option.label;
    select.appendChild(opt);
  });

  inputDiv.appendChild(label);
  inputDiv.appendChild(select);
  return inputDiv;
}

// Update image preview based on current input values
function updateImagePreview(selectedLabel, labelInputs, image) {
    const params = [...labelInputs]
    .filter((input) => input.value.trim() !== "")
    .reduce((acc, input) => {
      return {
        ...acc,
        [input.id]: input.value,
      };
    }, {});

  const encodedParams = btoa(JSON.stringify(params));
  image.setAttribute("src", `/preview-hq/${selectedLabel}/${encodedParams}`);
}

// Populate label selector dropdown
function populateLabelSelector(labelSelector, labelNames) {
  labelNames.forEach((label) => {
    labelSelector.add(new Option(label, label, false, false));
  });
}

// Handle label selection change
async function handleLabelChange({ labels, labelSelector, image, inputs }) {
  const selectedLabel = labelSelector.value;
  const labelData = labels.find((l) => l.labelName === selectedLabel);
  if (!labelData) {
    console.error("Label not found:", selectedLabel);
    return;
  }
  image.setAttribute("src", `/preview/${selectedLabel}`);

  // Clear and add new text fields
  inputs.innerHTML = "";
  const textFields = labelData.fields;
  textFields.forEach((field) => {
    if (field.type === "text") {
      inputs.appendChild(createTextInput(field));
    } else if (field.type === "option") {
      inputs.appendChild(createOptionInput(field));
    } else if (field.type === "imageUrl") {
      inputs.appendChild(createImageInput(field));
    }
  });

  const labelInputs = document.querySelectorAll(".label-input");
  const update = () => updateImagePreview(selectedLabel, labelInputs, image);
  labelInputs.forEach((input) => {
    input.addEventListener("change", update);
  });
}
