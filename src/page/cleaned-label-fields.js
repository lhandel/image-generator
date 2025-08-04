const labelId = "{{product.metafields.custom.label_id}}";
const image = document.querySelector("#image-preview");

// Fetch label data from API
async function fetchLabels(labelId) {
  const url = `https://bottle-stickers.ey.r.appspot.com/list/${labelId}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch labels");
  return response.json();
}

function createImageInput(field) {
  const wrapper = document.createElement("div");
  const inputDiv = document.createElement("div");
  inputDiv.className = "field custom";

  const label = document.createElement("label");
  label.setAttribute("for", field.name);
  label.textContent = field.label;
  label.className = "form__label custom";

  const input = document.createElement("input");
  input.type = "hidden";
  input.id = field.name;
  if (field.defaultValue) {
    input.value = field.defaultValue;
  }
  input.placeholder = field.placeholder ?? "";
  input.className = "form-control label-input custom-label-input";

  const fileUpload = document.createElement("input");
  fileUpload.type = "file";
  fileUpload.id = field.name;
  fileUpload.accept = "image/*";
  fileUpload.className = "field__input";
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
            updateImagePreview(
              labelId,
              document.querySelectorAll(".label-input"),
              image
            );
          }
          console.log("File uploaded successfully:", data);
          // Update the image preview or handle the response as needed
        });
    }
  });

  wrapper.appendChild(label);
  inputDiv.appendChild(input);
  inputDiv.appendChild(fileUpload);
  wrapper.appendChild(inputDiv);
  return wrapper;
}

// Create a labeled text input field
function createSelectInput(field) {
  const wrapper = document.createElement("div");
  const inputDiv = document.createElement("div");
  inputDiv.className = "field custom";

  const label = document.createElement("label");
  label.setAttribute("for", field.name);
  label.textContent = field.label;
  label.className = "form__label custom";

  const select = document.createElement("select");
  select.name = `properties[${field.name}]`;
  select.id = field.name;
  select.value = field.defaultValue || "";
  select.className = "field__input custom-label-input";
  select.setAttribute("form", "{{ 'product-form-' | append: section.id }}");
  console.log({ field });
  field.options.forEach((option) => {
    const opt = document.createElement("option");
    opt.value = option.value;
    opt.textContent = option.label;
    select.appendChild(opt);
  });
  inputDiv.appendChild(select);
  wrapper.appendChild(label);
  wrapper.appendChild(inputDiv);
  return wrapper;
}

// Create a labeled text input field
function createTextInput(field) {
  const wrapper = document.createElement("div");
  const inputDiv = document.createElement("div");
  inputDiv.className = "field custom";

  const label = document.createElement("label");
  label.setAttribute("for", field.name);
  label.textContent = field.label;
  label.className = "form__label custom";

  const input = document.createElement("input");
  input.type = "text";
  input.name = `properties[${field.name}]`;
  input.id = field.name;
  input.value = field.defaultValue || "";
  input.placeholder = field.placeholder || "";
  input.style = "padding: 12px";
  input.className = "field input custom-label-input";
  input.setAttribute("form", "{{ 'product-form-' | append: section.id }}");

  inputDiv.appendChild(input);
  wrapper.appendChild(label);
  wrapper.appendChild(inputDiv);
  return wrapper;
}

// Update image preview based on input values
function updateImagePreview(labelId, labelInputs, image) {
  if (!image) return;
  const params = [...labelInputs]
    .filter((input) => input.value.trim() !== "")
    .reduce((acc, input) => ({ ...acc, [input.id]: input.value }), {});
  const encodedParams = btoa(JSON.stringify(params));
  image.src = `https://bottle-stickers.ey.r.appspot.com/preview/${labelId}/${encodedParams}`;
}

// Main logic
async function initLabelFields(labelId) {
  const inputs = document.querySelector("#label-fields");
  try {
    const labelData = await fetchLabels(labelId);
    const textFields = Object.entries(labelData.fields).map(
      ([name, field]) => ({ ...field, name })
    );

    textFields.forEach((field) => {
      if (field.type === "text") {
        inputs.appendChild(createTextInput(field));
      } else if (field.type === "option") {
        inputs.appendChild(createSelectInput(field));
      } else if (field.type === "imageUrl") {
        inputs.appendChild(createImageInput(field));
      }
    });
    const labelInputs = document.querySelectorAll(".custom-label-input");
    const update = () => updateImagePreview(labelId, labelInputs, image);
    labelInputs.forEach((input) => input.addEventListener("change", update));
    update();
  } catch (error) {
    console.error("Error fetching labels:", error);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (labelId && labelId.length > 0) {
    initLabelFields(labelId);
  }
});
