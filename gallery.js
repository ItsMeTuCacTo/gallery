/* Name this external file gallery.js */

function upDate(previewPic) {
  /* 3a. Log to verify the event triggers */
  console.log("Event triggered: upDate");

  /* 3b. Log alt and src information from previewPic */
  console.log("Alt text:", previewPic.alt);
  console.log("Image source:", previewPic.src);

  /* 3c & 3e. Update text and backgroundImage of the element with id="image" */
  const imageDiv = document.getElementById("image");
  imageDiv.innerHTML = previewPic.alt;
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  console.log("Event triggered: unDo");

  /* 4a & 4b. Reset backgroundImage to url('') and text back to original prompt */
  const imageDiv = document.getElementById("image");
  imageDiv.style.backgroundImage = "url('')";
  imageDiv.innerHTML = "Hover over an image below to display here.";
}
