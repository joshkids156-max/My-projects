const cameraSpan = document.getElementById("camera");
const menuSpan = document.getElementById("menu");
const searchButton = document.querySelector(".search_button");
const headerBlock = document.querySelector(".header");
const brandName = document.querySelector(".brand_name");
const iconPic = document.querySelector(".icons");
const footerClass = document.querySelector(".footer");
const spanCategory = document.querySelector(".span_category");
let spanInputs = document.querySelector(".span_inputs");
const metaAi = document.querySelector(".meta_ai");
const addPhone = document.querySelector(".add_phone");
const stickerBox = footerClass.querySelector(".sticker");
const inputMessage = footerClass.querySelector(".input_message");
const addFile = footerClass.querySelector(".add_file_document");
const cameraVideo = footerClass.querySelector(".camera_video");
const microPhone = footerClass.querySelector(".microphone");
const backBtn = headerBlock.querySelector("#back-btn");
const chatImage = headerBlock.querySelector(".chat_image");
const videoCall = headerBlock.querySelector("#video-call");
const phoneCall = headerBlock.querySelector("#phone-call");
const chatName = headerBlock.querySelector("#chat-name");
const containerCage = document.querySelector(".container_cage");
const firstContainer = document.querySelector(".container");
const chatUser = firstContainer.querySelector(".chat_user1");
const secondContainer = document.querySelector(".container1");
const thirdContainer = document.querySelector(".container2");
const fourthContainer = document.querySelector(".container3");
const fifthContainer = document.querySelector(".container4");
const sixthContainer = document.querySelector(".container5");
const searchIcon = headerBlock.querySelector("#search_icon");
const horLinear = document.querySelector(".linear");
let spanStyle = headerBlock.querySelector("#span-inputs");

metaAi.classList.remove("span_clear");
addPhone.classList.remove("span_clear");

function searchAction() {
	headerBlock.removeChild(brandName);
	headerBlock.removeChild(iconPic);
	firstContainer.removeChild(spanCategory);
	document.body.removeChild(footerClass);
	document.body.removeChild(metaAi);
	document.body.removeChild(addPhone);
	headerBlock.prepend(searchButton);
	headerBlock.style.cssText = "box-shadow: 5px 5px 5px rgba(0, 0, 0, 0.45)";
	headerBlock.classList.remove("flex_item");
	horLinear.classList.remove("span_clear");
	spanStyle.classList.remove("span_clear");
	/*headerBlock.appendChild(searchButton);*/
}

searchButton.addEventListener("click", searchAction);
const MessageIcon = footerClass.querySelector("#menic");
const UpdateIcon = footerClass.querySelector("#upic");
const CommunityIcon = footerClass.querySelector("#coic");
const CallIcon = footerClass.querySelector("#caic");


MessageIcon.addEventListener("click", () => {
	firstContainer.classList.remove("span_clear");
	secondContainer.style.display = "none";
	thirdContainer.style.display = "none";
	fourthContainer.style.display = "none";
	brandName.innerText = "WhatsApp";
	brandName.style.cssText += "color: #17B200; font-size: 30px";
	cameraSpan.classList.remove("span_clear");
	searchIcon.classList.add("span_clear");
	MessageIcon.classList.add("active");
	UpdateIcon.classList.remove("active");
	CommunityIcon.classList.remove("active");
	CallIcon.classList.remove("active");
	messageClick();
})


UpdateIcon.addEventListener("click", () => {
	firstContainer.classList.add("span_clear");
	secondContainer.style.display = "block";
	thirdContainer.style.display = "none";
	fourthContainer.style.display = "none";
	headerBlock.style.top = "0";
	brandName.innerText = "Updates";
	brandName.style.cssText += "color: #000000; font-size: 28px";
	cameraSpan.classList.add("span_clear");
	searchIcon.classList.remove("span_clear");
	MessageIcon.classList.remove("active");
	UpdateIcon.classList.add("active");
	CommunityIcon.classList.remove("active");
	CallIcon.classList.remove("active");
	updateClick();
})


CommunityIcon.addEventListener("click", () => {
	firstContainer.classList.add("span_clear");
	secondContainer.style.display = "none";
	thirdContainer.style.display = "block";
	fourthContainer.style.display = "none";
	headerBlock.style.top = "0";
	brandName.innerText = "Communities";
	brandName.style.cssText += "color: #000000; font-size: 28px";
	cameraSpan.classList.add("span_clear");
	searchIcon.classList.add("span_clear");
	MessageIcon.classList.remove("active");
	UpdateIcon.classList.remove("active");
	CommunityIcon.classList.add("active");
	CallIcon.classList.remove("active");
	communityClick();
})


CallIcon.addEventListener("click", () => {
	firstContainer.classList.add("span_clear");
	secondContainer.style.display = "none";
	thirdContainer.style.display = "none";
	fourthContainer.style.display = "block";
	headerBlock.style.top = "0";
	brandName.innerText = "Calls";
	brandName.style.cssText += "color: #000000; font-size: 28px";
	cameraSpan.classList.add("span_clear");
	searchIcon.classList.remove("span_clear");
	MessageIcon.classList.remove("active");
	UpdateIcon.classList.remove("active");
	CommunityIcon.classList.remove("active");
	CallIcon.classList.add("active");
	callClick();
})


//function calls for each footer Child
function messageClick() {
	metaAi.classList.remove("span_clear");
	addPhone.classList.remove("span_clear");
}

function updateClick() {
	metaAi.classList.remove("span_clear");
	addPhone.classList.remove("span_clear");
}

function communityClick() {
	metaAi.classList.add("span_clear");
	addPhone.classList.add("span_clear");
}

function callClick() {
	metaAi.classList.add("span_clear");
	addPhone.classList.remove("span_clear");
}


chatUser.addEventListener("click", () => {
	backBtn.classList.remove("span_clear");
	chatImage.classList.remove("span_clear");
	videoCall.classList.remove("span_clear");
	phoneCall.classList.remove("span_clear");
	chatName.classList.remove("span_clear");
	brandName.classList.add("span_clear");
	cameraSpan.classList.add("span_clear");
	headerBlock.style.justifyContent = "center";
	stickerBox.classList.remove("span_clear");
	inputMessage.classList.remove("span_clear");
	addFile.classList.remove("span_clear");
	cameraVideo.classList.remove("span_clear");
	microPhone.classList.remove("span_clear");
	MessageIcon.style.display = "none";
	UpdateIcon.style.display = "none";
	CommunityIcon.style.display = "none";
	CallIcon.style.display = "none";
	metaAi.classList.add("span_clear");
	addPhone.classList.add("span_clear");
	firstContainer.style.display = "none";
	fifthContainer.style.display = "block";
	chatDate();
})

backBtn.addEventListener("click", () => {
	backBtn.classList.add("span_clear");
	chatImage.classList.add("span_clear");
	videoCall.classList.add("span_clear");
	phoneCall.classList.add("span_clear");
	chatName.classList.add("span_clear");
	brandName.classList.remove("span_clear");
	cameraSpan.classList.remove("span_clear");
	headerBlock.style.justifyContent = "space-between";
	stickerBox.classList.add("span_clear");
	inputMessage.classList.add("span_clear");
	addFile.classList.add("span_clear");
	cameraVideo.classList.add("span_clear");
	microPhone.classList.add("span_clear");
	MessageIcon.style.display = "block";
	UpdateIcon.style.display = "block";
	CommunityIcon.style.display = "block";
	CallIcon.style.display = "block";
	metaAi.classList.remove("span_clear");
	addPhone.classList.remove("span_clear");
	firstContainer.style.display = "block";
	fifthContainer.style.display = "none";
})

function chatDate() {
	const getDates = new Date();
	const newYear = getDates.getFullYear();
	let newMonth = getDates.getMonth();
	const newDate = getDates.getDate();
	if (newMonth === 0) {
		let newMonth = "January";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 1) {
		let newMonth = "Febuary";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 2) {
		let newMonth = "March";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 3) {
		let newMonth = "April";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 4) {
		let newMonth = "May";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 5) {
		let newMonth = "June";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 6) {
		let newMonth = "July";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 7) {
		let newMonth = "August";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 8) {
		let newMonth = "September";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 9) {
		let newMonth = "October";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 10) {
		let newMonth = "November";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	if (newMonth === 11) {
		let newMonth = "December";
		fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	}
	//fifthContainer.querySelector(".chat_ready_date").innerText = newMonth + " " + newDate + "," + newYear;
	fifthContainer.querySelector(".chat_ready_date").style.cssText = "padding: 6px; background: #E8E8E8; color: #0E0E0E; font-family: Sans-serif;border-radius: 7px;"
}

/*let currentSlideIndex = 0;

function showSlide(index) {
  for(currentSlideIndex; currentSlideIndex>=5; currentSlideIndex++) {
    firstContainer.style.display = index === currentSlideIndex ? 'block' : 'none';
    secondContainer.style.display = index === currentSlideIndex ? 'block' : 'none';
    thirdContainer.style.display = index === currentSlideIndex ? 'block' : 'none';
    fourthContainer.style.display = index === currentSlideIndex ? 'block' : 'none';
  }}

function handleNext() {
  currentSlideIndex = (currentSlideIndex + 1) % slides.length;
  showSlide();
}

function handlePrev() {
  currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
  showSlide();
}

//showSlide(index);
let touchStartX = 0;
containerCage.addEventListener('touchstart', (event) => {
  touchStartX = event.touches[0].clientX;
});

slideshowContainer.addEventListener('touchend', (event) => {
  const touchEndX = event.changedTouches[0].clientX;
  if (touchEndX - touchStartX > 50) {
    handlePrev();
  } else if (touchStartX - touchEndX > 50) {
    handleNext();
  }
});*/


const menuIcon = headerBlock.querySelector(".menu_icon");
let menuLists = menuIcon.querySelector(".menu_lists");


const menuLists1 = menuLists.firstElementChild;

menuLists1.addEventListener("click", openSixthContainer);

function openSixthContainer() {
	brandName.classList.add("span_clear");
	cameraSpan.classList.add("span_clear");
	menuSpan.classList.add("span_clear");
	footerClass.style.display = "none";
	metaAi.classList.add("span_clear");
	addPhone.classList.add("span_clear");
	firstContainer.classList.add("span_clear");
	sixthContainer.classList.remove("span_clear");
	const displayTime = setTimeout(function() {
		menuLists.style.display = "none";
	}, -200);
	const menuBtn = menuIcon.querySelector("#menu");
	menuBtn.addEventListener("click", function() {
		menuLists.style.display = "block";
	})

	const bodySite = document.body;
	bodySite.onclick = () => {
		menuLists.classList.add("span_clear")
		/*   if(bodySite && !menuIcon) {
           menuLists.style.display = "none";
        }
       else if(!bodySite && menuIcon) {
            menuLists.style.display = "block";
        }
    */
	}
	headerBlock.classList.remove("flex_item");
	headerBlock.querySelector("#search-button1").classList.remove("span_clear");

	const sourCont = sixthContainer.querySelector("label");
	let sourSpan = sourCont.querySelector("span");
	sourSpan.getAttribute("we");
	const selLabel = document.createElement("span");
	let cancelSign = document.createElement("span");
	let imgGet = document.createElement("img");
	let imgCont = document.createElement("div");
	sourCont.onclick = () => {
		imgCont.classList.add("img-cont");
		imgCont.style.cssText = "min-width:100%; overflow-x: scroll;position:relative";
		imgGet.setAttribute("src",
			"lamine yamal.jpg");
		imgCont.append(selLabel);
		selLabel.prepend(imgGet);
		imgGet.style.cssText = "overflow:none";
		imgGet.style.cssText =
		"width:30px;height:30px;border-radius:50%;margin-left:20px";
		alert(sourSpan);
		if (sourSpan === "22px") { {headerBlock.append(selLabel);}}
		cancelSign.prepend(document.createElement("p"));
		searchButton.emitter.removeAllListeners('searchAction');
	}
}