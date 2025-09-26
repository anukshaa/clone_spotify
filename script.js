// // console.log('Loaded script.js');

// // async function getSongs() {
// //     let a = await fetch("http://127.0.0.1:5500/songs.html");
// //     let response = await a.text();

// //     let element = document.createElement('div');  // temp container
// //     element.innerHTML = response;

// //     let as = element.getElementsByTagName("a");
// //     let songs = [];
// //     for (let index = 0; index < as.length; index++) {
// //         const element = as[index];
// //         let href = element.getAttribute("href")
// //         if (href.endsWith(".mp3")) {
// //             songs.push(("http://127.0.0.1:5500/" + href).split("http://127.0.0.1:5500/")[1]);
// //         }

// //     }
// //     return songs;

// // }

// // const playMusic = (track) => {
// //     let audio = new Audio(track);
// //     audio.play();
// // }
// // async function main() {
// //     let currentSong;

// //     let songs = await getSongs();
// //console.log(songs);

// // let btn = document.createElement("button");
// // btn.textContent = "Play First Song";
// // document.body.appendChild(btn);

// // btn.addEventListener("click", () => {
// //     let audio = new Audio(songs[0]);
// //     audio.play();
// // });


// // let songUL = document.querySelector(".songList").getElementsByTagName("ul")[0];
// // for (const song of songs) {
// //     songUL.innerHTML = songUL.innerHTML + `<li>

// //                         <img class="invert" width="34" src="music.svg" alt="" >
// //                         <div class="info">
// //                             <div>${song}</div>
// //                             <div>Artist Name</div>
// //                         </div>
// //                         <div class="playnow">
// //                             <span>Play Now</span>
// //                         <img class ="invert" src="play.svg" alt="">
// //                         </div>

// //                       </li>`;
// // }
// //attach an event listener to each song
// //var audio = new Audio(songs[0]);
// //audio.play();
// // Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(li=> {
// //     li.addEventListener("click", event => {
// //         //console.log(e.querySelector(".info").firstElementChild.innerHTML);
// //         const track = li.querySelector(".info div").innerHTML;
// //         console.log("Clicked track:", track);
// //         playMusic(track);
// //     })
// // });
// // songUL.querySelectorAll("li").forEach(li => {
// //     li.addEventListener("click", () => {
// //         const track = li.querySelector(".info div").innerHTML;
// //         console.log("Clicked track:", track);
// //         playMusic(track);
// //     });
// // });

// // audio.addEventListener("loadeddata", () => {
// //     let duration = audio.duration;
// //     console.log(duration);
// // })
// //}

// console.log('Loaded script.js');

// //function for converting seconds to minutes and seconds
// function secondsToMinutesSeconds(seconds) {
//     let min = Math.floor(seconds / 60);
//     let sec = Math.floor(seconds % 60);
//     if (sec < 10) sec = "0" + sec; // add leading zero if needed
//     return `${min}:${sec}`;
// }


// // Fetch all songs from songs.html
// async function getSongs() {
//     let response = await fetch("http://127.0.0.1:5500/songs.html");
//     let text = await response.text();

//     let container = document.createElement('div'); // temporary container
//     container.innerHTML = text;

//     let links = container.getElementsByTagName("a");
//     let songs = [];

//     for (let link of links) {
//         let href = link.getAttribute("href");
//         if (href.endsWith(".mp3")) {
//             // full URL so Audio can play it
//             songs.push("http://127.0.0.1:5500/" + href);
//         }
//     }

//     return songs;
// }

// // Play music and stop previous if any
// let currentAudio = null;
// let songs = [];
// const playMusic = (track) => {
//     if (currentAudio) {       //if any music is playing it is stopped 
//         currentAudio.pause();  //timer is rewinded to zero to start
//         //from beginning
//         currentAudio.currentTime = 0;
//     }
//     currentAudio = new Audio(track);
//     currentAudio.play().catch(err => console.error("Play failed:", err));
//     play.src = "pause.svg"; //change icon to pause when music is playing

//     document.querySelector(".songinfo").innerHTML = track;
//     document.querySelector(".songtime").innerHTML = "00:00/00:00";

//     //listen for time update event
//     currentAudio.addEventListener("timeupdate", () => {
//         console.log(currentAudio.currentTime, currentAudio.duration);
//         document.querySelector(".songtime").innerHTML =
//             `${secondsToMinutesSeconds(currentAudio.currentTime)} / ${secondsToMinutesSeconds(currentAudio.duration)}`;

//     });


//     //autoplay next song when current ends
//     currentAudio.addEventListener("ended", () => {
//         let currentIndex = songs.indexOf(track);
//         let nextIndex = (currentIndex + 1) % songs.length;
//         playMusic(songs[nextIndex]);
//     });
// };

// // Main function
// async function main() {
//     songs = await getSongs();
//     const songUL = document.querySelector(".songList ul");
//     songUL.innerHTML = ""; // clear any existing content
//     //currentAudio.src = songs[0]; //set initial song
//     console.log("Fetched songs:", songs);
//     //playMusic(songs[0],true); //autoplay first song


//     let btn = document.createElement("button");
//     btn.textContent = "Play Music";
//     document.body.appendChild(btn);

//     // ✅ start first song only when user clicks
//     btn.addEventListener("click", () => {
//         if (songs.length > 0) {
//             playMusic(songs[0]);
//         }
//         btn.style.display = "none"; // hide button after first click
//     });


//     // let songUL = document.querySelector(".songList ul");
//     // songUL.innerHTML = ""; // clear any existing content

//     // Create <li> elements dynamically
//     for (const song of songs) {
//     const songName = song.split("/").pop(); // song1.mp3
//     songUL.innerHTML += `
//     <li data-track="${song}">
//         <img class="invert" width="34" src="music.svg" alt="" >
//         <div class="info">
//             <div>${songName}</div>
//             <div>Artist Name</div>
//         </div>
//         <div class="playnow">
//             <span>Play Now</span>
//             <img class="invert" src="play.svg" alt="">
//         </div>
//     </li>`;
// }

//     }

//     // Attach click listeners after <li> elements exist
//      // Click listener on songs
//     songUL.querySelectorAll("li").forEach(li => {
//         li.addEventListener("click", () => {
//             const track = li.dataset.track;
//             playMusic(track);
//         });
//     });



//     //attach an event listener to play next and previous

//     const play = document.getElementById("play");

//     play.addEventListener("click", () => {
//         if (!currentAudio) {
//             // first click: start the first song
//             if (songs.length > 0) {
//                 playMusic(songs[0]);
//             }
//         } else {
//             // toggle play/pause for the current song
//             if (currentAudio.paused) {
//                 currentAudio.play();
//                 play.src = "pause.svg";
//             } else {
//                 currentAudio.pause();
//                 play.src = "play.svg";
//             }
//         }
//     });





// main();






// //main();




console.log('Loaded script.js');

// Convert seconds to "minutes:seconds" format
function secondsToMinutesSeconds(seconds) {
    let min = Math.floor(seconds / 60);
    let sec = Math.floor(seconds % 60);
    if (sec < 10) sec = "0" + sec;
    return `${min}:${sec}`;
}

let currentAudio = null; // Currently playing audio object
let songs = [];          // List of song URLs
let currentIndex = 0;    // Index of the currently playing song

// Fetch all songs from songs.html
async function getSongs() {
    let response = await fetch("http://127.0.0.1:5500/songs.html");
    let text = await response.text();

    let container = document.createElement('div');
    container.innerHTML = text;

    let links = container.getElementsByTagName("a");
    let songsList = [];

    for (let link of links) {
        let href = link.getAttribute("href");
        if (href.endsWith(".mp3")) {
            songsList.push("http://127.0.0.1:5500/" + href); // full URL for audio
        }
    }
    return songsList;
}

// Play a song, stop previous if any
const playMusic = (track, index = 0) => {
    currentIndex = index; // Update current index

    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    currentAudio = new Audio(track);

    currentAudio.play().catch(err => console.error("Play failed:", err));

    // Update song info bar
    document.querySelector(".songinfo").innerHTML = track.split("/").pop();
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";

    // Change play button to pause icon
    const playBtn = document.getElementById("play");
    if (playBtn) playBtn.src = "pause.svg";

    // Update time + progress circle
    currentAudio.addEventListener("timeupdate", () => {
        document.querySelector(".songtime").innerHTML =
            `${secondsToMinutesSeconds(currentAudio.currentTime)} / ${secondsToMinutesSeconds(currentAudio.duration)}`;
        document.querySelector(".circle").style.left =
            (currentAudio.currentTime / currentAudio.duration) * 100 + "%";
    });

    // Seekbar click
    document.querySelector(".seekbar").addEventListener("click", (e) => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentAudio.currentTime = (currentAudio.duration * percent) / 100;
    });

    // Hamburger menu open
    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0";
    });

    // Close sidebar
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-120%";
    });

    

    // Autoplay next song after current ends
    currentAudio.addEventListener("ended", () => {
        playNext();
    });
};

// Play next song
const playNext = () => {
    currentIndex = (currentIndex + 1) % songs.length;
    playMusic(songs[currentIndex], currentIndex);
};

// Play previous song
const playPrev = () => {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    playMusic(songs[currentIndex], currentIndex);
};

//add event listener for volume
document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change",(e) => {
    currentAudio.volume=parseInt(e.target.value)/100;
})

// Main function
async function main() {
    songs = await getSongs();
    const songUL = document.querySelector(".songList ul");
    songUL.innerHTML = "";

    console.log("Fetched songs:", songs);

    // Build song list
    songs.forEach((song, i) => {
        const songName = song.split("/").pop();
        songUL.innerHTML += `
        <li data-track="${song}" data-index="${i}">
            <img class="invert" width="34" src="music.svg" alt="" >
            <div class="info">
                <div>${songName}</div>
                <div>Artist Name</div>
            </div>
            <div class="playnow">
                <span>Play Now</span>
                <img class="invert" src="play.svg" alt="">
            </div>
        </li>`;
    });

    // Song click plays immediately
    songUL.querySelectorAll("li").forEach(li => {
        li.addEventListener("click", () => {
            const track = li.dataset.track;
            const index = parseInt(li.dataset.index);
            playMusic(track, index);
        });
    });

    // Show "Play First Song" button to satisfy autoplay policy
    if (songs.length > 0) {
        const startBtn = document.createElement("button");
        startBtn.textContent = "Play First Song";
        document.body.appendChild(startBtn);

        startBtn.addEventListener("click", () => {
            playMusic(songs[0], 0);
            startBtn.style.display = "none";
        });
    }

    // Play/Pause button
    const playBtn = document.getElementById("play");
    if (playBtn) {
        playBtn.addEventListener("click", () => {
            if (!currentAudio) {
                if (songs.length > 0) playMusic(songs[0], 0);
            } else {
                if (currentAudio.paused) {
                    currentAudio.play();
                    playBtn.src = "pause.svg";
                } else {
                    currentAudio.pause();
                    playBtn.src = "play.svg";
                }
            }
        });
    }

    // Previous/Next buttons
    const prevBtn = document.getElementById("previous");
    const nextBtn = document.getElementById("next");

    if (prevBtn) prevBtn.addEventListener("click", playPrev);
    if (nextBtn) nextBtn.addEventListener("click", playNext);
}

// Run main
main();




