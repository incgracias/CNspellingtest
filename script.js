let currentUnit = 8;
let currentWords = units[8];

let currentIndex = 0;

let score = 0;
let total = 0;

let wrongWords = [];

let quizWords = [];
let quizIndex = 0;

let currentQuestion = null;



// --------------------
// Unit選択
// --------------------

function loadUnit(unit){

currentUnit = unit;
currentWords = units[unit];

currentIndex = 0;

showWord();

startQuiz();


}


// --------------------
// 学習カード
// --------------------

function showWord(){

    const word =
    currentWords[currentIndex];

    document.getElementById("englishWord")
    .textContent =
    word.en;

    document.getElementById("chineseWord")
    .textContent =
    word.cn;

    document.getElementById("pinyin")
    .textContent = "";

    document.getElementById("japanese")
    .textContent = "";

    const card =
    document.querySelector(".card");

    if(word.type === "sentence"){

        card.style.background =
        "#fff8dc";

    }else{

        card.style.background =
        "white";

    }

}


function nextWord(){

    currentIndex++;

    // 単語終了
    if(currentIndex >= currentWords.length){

    currentIndex = 0;

}    

showWord();

}


function showPinyin(){

    const word = currentWords[currentIndex];

    document.getElementById("pinyin").textContent =
        word.py || "";

}



function showJapanese(){

    const word = currentWords[currentIndex];

    document.getElementById("japanese").textContent =
        word.jp || "";

}



function speakWord(){

const word = currentWords[currentIndex];

const utterance =
new SpeechSynthesisUtterance(word.cn);

utterance.lang = "zh-CN";

speechSynthesis.speak(utterance);

}


// --------------------
// シャッフル
// --------------------

function shuffle(array){

for(let i=array.length-1;i>0;i--){

const j =
Math.floor(Math.random()*(i+1));

[array[i],array[j]] =
[array[j],array[i]];

}

return array;

}



// --------------------
// テスト開始
// --------------------

function startQuiz(){

    // 例文を除外
    quizWords = currentWords.filter(
        word => word.type !== "sentence"
    );

    quizWords = shuffle([...quizWords]);

    quizIndex = 0;

    score = 0;
    total = 0;

    nextQuestion();
}



// --------------------
// 次の問題
// --------------------

function nextQuestion(){

    if(quizIndex >= quizWords.length){

        finishQuiz();
        return;
    }

    currentQuestion =
    quizWords[quizIndex];

    // 問題は拼音
    document.getElementById("question")
    .textContent =
    currentQuestion.py;

    let choices =
    [currentQuestion.cn];

    // 選択肢作成
    while(choices.length < 4){

        let randomWord =
        quizWords[
            Math.floor(
                Math.random()*quizWords.length
            )
        ];

        if(
            !choices.includes(randomWord.cn)
        ){
            choices.push(randomWord.cn);
        }
    }

    choices = shuffle(choices);

    const choicesDiv =
    document.getElementById("choices");

    choicesDiv.innerHTML = "";

    choices.forEach(choice=>{

        const btn =
        document.createElement("button");

        btn.className =
        "choiceBtn";

        btn.textContent =
        choice;

        btn.onclick =
        ()=>checkAnswer(choice);

        choicesDiv.appendChild(btn);

    });

}


// --------------------
// 採点
// --------------------

function checkAnswer(answer){

total++;

if(answer === currentQuestion.cn){

score++;

}else{

addWrongWord(currentQuestion);

}

quizIndex++;

updateScore();

nextQuestion();

}



// --------------------
// テスト終了
// --------------------

function finishQuiz(){

    const percent =
    Math.round(
        score / total * 100
    );

    alert(

        "🎉 テスト終了\n\n" +

        "正解数 : " +
        score +
        " / " +
        total +

        "\n\n正答率 : " +
        percent +
        "%"

    );

    saveScore();

    updateProgress();

}


// --------------------
// 間違った単語
// --------------------

function addWrongWord(word){

if(

!wrongWords.some(
w=>w.cn===word.cn
)

){

wrongWords.push(word);

saveWrongWords();

updateWrongWords();

}

}



function updateWrongWords(){

const list =
document.getElementById("wrongList");

list.innerHTML = "";

wrongWords.forEach(word=>{

const li =
document.createElement("li");

li.textContent =
word.cn +
" (" +
word.py +
")";

list.appendChild(li);

});

}



// --------------------
// 復習モード
// --------------------

function reviewWrongWords(){

if(wrongWords.length===0){

alert(
"間違った単語はありません"
);

return;

}

currentWords =
[...wrongWords];

startQuiz();

}



// --------------------
// 成績
// --------------------

function updateScore(){

document.getElementById("score")
.textContent =

score +
" / " +
total;

}



function updateProgress(){

let percent = 0;

if(total>0){

percent =
Math.round(
(score/total)*100
);

}

document.getElementById("progress")
.textContent =
percent + "%";

}



// --------------------
// 保存
// --------------------

function saveScore(){

localStorage.setItem(
"score",
score
);

localStorage.setItem(
"total",
total
);

}



function loadScore(){

score =
parseInt(
localStorage.getItem("score")
) || 0;

total =
parseInt(
localStorage.getItem("total")
) || 0;

updateScore();

updateProgress();

}



function saveWrongWords(){

localStorage.setItem(

"wrongWords",

JSON.stringify(
wrongWords
)

);

}



function loadWrongWords(){

const data =

localStorage.getItem(
"wrongWords"
);

if(data){

wrongWords =
JSON.parse(data);

updateWrongWords();

}

}



// --------------------
// 起動
// --------------------

window.onload = function(){

loadScore();

loadWrongWords();

showWord();

startQuiz();

};

// --------------------
// 間違った単語を削除
// --------------------

function clearMistakes(){

    wrongWords = [];

    localStorage.removeItem("wrongWords");

    updateWrongWords();

}