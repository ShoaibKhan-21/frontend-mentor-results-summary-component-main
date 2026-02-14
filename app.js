const summaryData = [
  { category: "Reaction", score: 80, icon: "./assets/images/icon-reaction.svg" },
  { category: "Memory", score: 92, icon: "./assets/images/icon-memory.svg" },
  { category: "Verbal", score: 61, icon: "./assets/images/icon-verbal.svg" },
  { category: "Visual", score: 72, icon: "./assets/images/icon-visual.svg" }
];

const summaryList=document.querySelector('.summary-list');
const totalScoreEl=document.getElementById('total-score');

function createSummaryItems(){
    summaryList.innerHTML="";
    let total=0;

    summaryData.forEach(item=>{
        total+=item.score;

        const li=document.createElement('li');
        li.classList.add(item.category.toLowerCase());

        li.innerHTML=`
        <img src=${item.icon} alt=${item.category}>
        <span>${item.category}</span>
        <span class="score">${item.score}</span>
        `

        summaryList.append(li);
    });

    const average=Math.round(total/summaryData.length);
    animateScore(average);
}

function animateScore(finalScore){
    let crnt=5;
    
    const interval=setInterval(()=>{
        totalScoreEl.innerText=crnt;
        crnt++;
        if(crnt>=finalScore){
            clearInterval(interval);
        }
    },20);
    
}

const continueBtn=document.querySelector('.continue');
continueBtn.addEventListener('click', ()=>{
    summaryData.forEach(item=>{
        item.score=Math.floor(Math.random()*41+60);
    });

    createSummaryItems();
})
createSummaryItems();