const showLoader=()=>{
  document.getElementById('loader').classList.remove('hidden');
  document.getElementById('video-container').classList.add('hidden');

};

const hideLoader=()=>{
  document.getElementById('loader').classList.add('hidden');
  document.getElementById('video-container').classList.remove('hidden');

};


function removeActiveClass(){
  const activeButtons=document.getElementsByClassName('active');

  for(let btn of activeButtons){
    btn.classList.remove('active');
  }
  // console.log(activeButtons)
}

function loadCategories() {
    // 1- fetch the data
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")
      //2 - convert promise to json
      .then((res) => res.json())
      //3 - send data to display
      .then((data) => displayCategories(data.categories));
  }

  function loadVideos(searchText="") {
    showLoader()
    // 1- fetch the data
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`)
      //2 - convert promise to json
      .then((response) => response.json())
      //3 - send data to display
      .then((data) =>{
        removeActiveClass();
        document.getElementById('btn-all').classList.add('active')
        displayVideos(data.videos);
      }) ;
  }

  function displayCategories(categories) {
    // get the container
    const categoryContainer = document.getElementById("category-container");
  
    // Loop operation on Array of object
    for (let cat of categories) {
      // console.log(cat);
  
      // create Element
      const categoryDiv = document.createElement("div");
  
      categoryDiv.innerHTML = `
      <button id="btn-${cat.category_id}" onclick="loadCategoryVideo(${cat.category_id})" class="btn btn-sm hover:bg-[#FF1F3D]  hover:text-white">${cat.category}</button>
      `;
  
      // Append the Element
      categoryContainer.append(categoryDiv);
    }
  }

  const loadCategoryVideo=(id)=>{

    showLoader();
    
     const url=`https://openapi.programming-hero.com/api/phero-tube/category/${id}`
     console.log(url);

     fetch(url)
     .then((res)=>res.json())
    .then(data=>{
      removeActiveClass()
        const clickedButton=document.getElementById(`btn-${id}`);
        clickedButton.classList.add("active")
        console.log(clickedButton);
    
        displayVideos(data.category)})

  }

  const loadVideoDetails=(videoID)=>{
    console.log(videoID)
    const url=`https://openapi.programming-hero.com/api/phero-tube/video/${videoID}`
    fetch(url)
    .then((res)=>res.json())
    .then((data)=>displayVideoDetails(data.video))
  }

  const displayVideoDetails=(video)=>{
    console.log(video);
    document.getElementById('video_details').showModal()
    const detailsContainer=document.getElementById('details-container');

    detailsContainer.innerHTML=`
    <div class="card bg-base-100 image-full shadow-sm">
  <figure>
    <img
      src="${video.thumbnail}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${video.title}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div class="card-actions justify-end">
      
    </div>
  </div>
</div>
`
  }

//   {
//     "category_id": "1003",
//     "video_id": "aaaf",
//     "thumbnail": "https://i.ibb.co/5LRQkKF/stick-and-stones.jpg",
//     "title": "Sticks & Stones",
//     "authors": [
//         {
//             "profile_picture": "https://i.ibb.co/rdTZrCM/dev.jpg",
//             "profile_name": "Dave Chappelle",
//             "verified": true
//         }
//     ],
//     "others": {
//         "views": "113K",
//         "posted_date": ""
//     },
//     "description": "Dave Chappelle's 'Sticks & Stones' has garnered 113K views and remains a controversial yet highly engaging piece of stand-up comedy. Known for his fearless approach, Dave dives into a wide range of topics, delivering his unique perspective with wit and sharp humor. As a verified artist, Dave's comedy is raw, honest, and unapologetically funny."
// }

  const displayVideos=(videos)=>{
    const videoContainer=document.getElementById('video-container');

    videoContainer.innerHTML=""

    if(videos.length==0){
        videoContainer.innerHTML=`
          <div class="flex col-span-full text-center justify-center items-center flex-col py-20">
            <img class="w-[120px]" src="assets/Icon.png" alt="">
            <h2 class="text-2xl font-bold">Oops!! Sorry, There is no content here</h2>
        </div>`;
        hideLoader();
        return;
    }

    videos.forEach(video => {
        // console.log(video)
        const videoCard=document.createElement('div')
        videoCard.innerHTML=`
        <div class="card bg-base-100">
            <figure class="relative">
              <img class="w-full h-[150px] object-cover"
                src="${video.thumbnail}"
                alt="Shoes" />
                <span class="absolute text-white bg-black rounded text-sm bottom-2 right-2 p-1">3hrs 56 min ago</span>
            </figure>
            <div class="flex gap-3 px-0 py-5">
              <div class="profile">

                <div class="avatar">
                    <div class="w-10 rounded-full">
                      <img src="${video.authors[0].profile_picture}" />
                    </div>
                  </div>

              </div>
              <div class="intro">

                <h2 class="text-sm font-semibold">${video.title}</h2>
                <p class="flex gap-1 text-sm text-gray-400">${video.authors[0].profile_name}
                 ${video.authors[0].verified == true ? `<img class="w-5 h-5" src="https://img.icons8.com/?size=96&id=98A4yZTt9abw&format=png" alt="">` : ``}</p>
                <p class="text-sm text-gray-400">${video.others.views} views</p>

              </div>
              </div>
            </div>
            <button onclick="loadVideoDetails('${video.video_id}')" class="btn btn-block">Show details</button>
          </div>
`;
        //append
        videoContainer.append(videoCard)
       
    });
    hideLoader();
  }

  document.getElementById('search-input').addEventListener("keyup",(e)=>{
    const input=e.target.value;
    // console.log(input)
    loadVideos(input)
  })


  loadCategories()
