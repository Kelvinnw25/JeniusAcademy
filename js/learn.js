const modal = document.getElementById("courseModal");

// Get the <span> element that closes the modal
const span = document.getElementsByClassName("close")[0];

// When the user clicks on the button, open the modal and set the video source
function openModal(videoSrc) {
	const iframe = document.getElementById("video");
	iframe.src = videoSrc;
	modal.style.display = "flex";
}

// When the user clicks on <span> (x), close the modal
span.onclick = function () {
	closeModal();
};

// When the user clicks anywhere outside of the modal, close it
window.onclick = function (event) {
	if (event.target == modal) {
		closeModal();
	}
};

function closeModal() {
	const iframe = document.getElementById("video");
	iframe.src = "";
	modal.style.display = "none";
}
