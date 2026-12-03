const searchButton =
  document.querySelector("#search-button");

const quizButton =
  document.querySelector("#quiz-button");

const searchScreen =
  document.querySelector("#search-screen");

const quizScreen =
  document.querySelector("#quiz-screen");

const categoryItems = document.querySelectorAll(".category-item");

const modeSwitch =
  document.querySelector("#sign-page .mode-switch");

const incompleteModal =
  document.querySelector("#incomplete-modal");

const incompleteModalClose =
  document.querySelector("#incomplete-modal-close");

const signButton =
  document.querySelector("#sign-button");

const fingerButton =
  document.querySelector("#finger-button");

const signPage =
  document.querySelector("#sign-page");

const fingerPage =
  document.querySelector("#finger-page");

const fingerSearchButton =
  document.querySelector("#finger-search-button");

const fingerQuizButton =
  document.querySelector("#finger-quiz-button");

const fingerSearchScreen =
  document.querySelector("#finger-search-screen");

const fingerQuizScreen =
  document.querySelector("#finger-quiz-screen");  

const fingerCategoryItems =
  document.querySelectorAll(".finger-category-item");

const fingerModeSwitch =
  document.querySelector(
    "#finger-page .mode-switch"
  );

const videoModal =
  document.querySelector("#video-modal");

const modalYoutube =
  document.querySelector("#modal-youtube");

const modalTitle =
  document.querySelector("#modal-title");

const modalClose =
  document.querySelector("#video-modal-close");

const signSearchInput =
  document.querySelector("#sign-search-input");

const signSearchButton =
  document.querySelector("#sign-search-button");

const itemContents =
  document.querySelector("#sign-page .item-contents");

const searchArea =
  document.querySelector("#sign-page .search-area");

const quizAnswerArea =
  document.querySelector("#quiz-answer-area");

const quizAnswerInput =
  document.querySelector("#quiz-answer-input");

const quizAnswerButton =
  document.querySelector("#quiz-answer-button");

const quizAnswerTitle =
  document.querySelector("#quiz-answer-title");

const quizAfterButtons =
  document.querySelector("#quiz-after-buttons");

const nextQuizButton =
  document.querySelector("#next-quiz-button");

const viewResultsButton =
  document.querySelector("#view-results-button");

const imageModal =
  document.querySelector("#image-modal");

const modalImage =
  document.querySelector("#modal-image");

const imageModalTitle =
  document.querySelector("#image-modal-title");

const imageModalClose =
  document.querySelector("#image-modal-close");

const fingerItemSearchArea =
  document.querySelector(
    ".finger-item-search-area"
  );

const fingerItemSearchInput =
  document.querySelector(
    "#finger-item-search-input"
  );

const fingerItemSearchButton =
  document.querySelector(
    "#finger-item-search-button"
  );

//説明文を変更
const fingerSubtitle =
  document.querySelector("#finger-subtitle");

let currentSignCategoryKey =
"robocon";


const fingerCategoryGuide =
  document.querySelector(
    "#finger-category-guide"
  );


// 手話ページの初期表示
searchScreen.style.display =
  "block";

quizScreen.style.display =
  "none";

modeSwitch.style.display =
  "flex";



// ゆびもじ

// 案内画面を表示
fingerCategoryGuide.style.display =
  "block";

// 学習画面を非表示
fingerSearchScreen.style.display = "none";

// クイズ画面を非表示
fingerQuizScreen.style.display = "none";

// しらべる・クイズのボタンを非表示
fingerModeSwitch.style.display = "none";

  





/* =========================
   クイズ回答後の正誤画像表示
   しゅわ・ゆびもじ共通
========================= */

function showQuizAnswerWithImage(answerElement, title, isCorrect) {

  // 以前の表示内容を削除
  answerElement.replaceChildren();

  // 正解・不正解に応じた画像を作成
  const resultImage = document.createElement("img");

  resultImage.src = isCorrect
    ? "images/正解.png"
    : "images/不正解.png";

  resultImage.alt = isCorrect ? "正解" : "不正解";
  resultImage.className = "quiz-result-mark";

  // 正しい答えの文字
  const answerText = document.createElement("span");
  answerText.textContent = title;

  // 画像と文字を並べる
  answerElement.appendChild(resultImage);
  answerElement.appendChild(answerText);

  // 表示
  answerElement.style.display = "flex";
}













searchButton.addEventListener("click", function() {

  // ボタンの色を変更
  searchButton.classList.add("active");
  quizButton.classList.remove("active");

  // 画面を変更
  searchScreen.style.display = "block";
  quizScreen.style.display = "none";

  // 検索欄を表示
  searchArea.style.display = "block";

});



quizButton.addEventListener("click", function() {

  // ボタンの色を変更
  quizButton.classList.add("active");
  searchButton.classList.remove("active");

  // 画面を変更
  quizScreen.style.display = "block";
  searchScreen.style.display = "none";

  // 検索欄を非表示
  searchArea.style.display = "none";

  // クイズを開始
  startQuiz();

});




//=========================
//   しゅわ／ゆびもじ切り替え
//=========================


signButton.addEventListener("click", function() {

  // ① 手話ページを表示する
  signPage.style.display = "block";
  fingerPage.style.display = "none";

  // ② 上部ボタンの色を変更する
  signButton.classList.add("active");
  fingerButton.classList.remove("active");

  // ④ 未完成カテゴリーの案内を非表示にする
  modeSwitch.classList.remove("show-incomplete");

  // ⑤ 「調べる」「クイズ」のボタンを表示する
  modeSwitch.style.display = "flex";

  // ⑥ 「調べる」モードを選択する
  searchButton.classList.add("active");
  quizButton.classList.remove("active");

  searchScreen.style.display = "block";
  quizScreen.style.display = "none";

  // ⑦ 検索欄を表示する
  searchArea.style.display = "block";

  // ⑧ 選択中のカテゴリーを「よく使う手話」にする
  currentSignCategoryKey = "robocon";
  currentQuizCategoryKey = "robocon";

  // ⑨ 右側カテゴリーの選択状態を解除する
  categoryItems.forEach(function(item) {
    item.classList.remove("active");
  });

  // ⑩ 「よく使う手話」のボタンを選択状態にする
  const roboconButton = document.querySelector(
    '#sign-page .category-item[data-category="robocon"]'
  );

  roboconButton.classList.add("active");

  // ⑪ 左上にカテゴリー名を表示する
  modeSwitch.dataset.category = "よく使う手話";

  // ⑫ 「よく使う手話」の内容を表示する
  showCategory("robocon");

});





fingerButton.addEventListener("click", function() {

  // 指文字の案内画面を非表示
  fingerCategoryGuide.style.display = "none";

  // 指文字の学習画面を表示
  fingerSearchScreen.style.display = "block";

  // クイズ画面を非表示
  fingerQuizScreen.style.display = "none";

  // 指文字ページを開いたとき、「調べる」「クイズ」ボタンを非表示
  fingerModeSwitch.style.display = "none";

  // 「調べる」を選択状態にする
  fingerSearchButton.classList.add("active");
  fingerQuizButton.classList.remove("active");


  // 指文字のカテゴリー選択状態を解除
  fingerCategoryItems.forEach(function(item) {
    item.classList.remove("active");
  });

  // 「指文字表」のボタンを選択状態にする
  const fingerChartButton = document.querySelector(
    '#finger-page .finger-category-item[data-category="chart"]'
  );

  fingerChartButton.classList.add("active");


  // ボタンの選択状態
  fingerButton.classList.add("active");
  signButton.classList.remove("active");

  // 指文字ページを表示
  fingerPage.style.display = "block";
  signPage.style.display = "none";

});







//=========================
//   手話側の「一覧を表示する関数」
//=========================
function showCategory(categoryKey) {

  // 指定されたカテゴリーのデータを取得
  const items =
    categoryData[categoryKey];


  // 今まで表示されていたものを消す
  itemContents.innerHTML = "";


  // itemを1個ずつ作る
  items.forEach(function(data) {

    const itemElement =
      document.createElement("div");

    itemElement.classList.add("item");


    itemElement.innerHTML = `
      <div
        class="youtube-box"
        data-video-id="${data.videoId}"
        data-title="${data.title}">

        <img
          src="${data.image}"
          alt="${data.title}の動画を見る"
          class="video-thumbnail">

      </div>

      <p class="item-title">
        ${data.title}
      </p>
    `;


    itemContents.appendChild(itemElement);

  });

}




//=========================
//   手話側の「右側カテゴリー」
//   手話リスト
//=========================

const categoryData = {

//ロボコンでよく使う手話　10個
  robocon: [
    {
      videoId: "ymiuHSRQ3qw",
      title: "おはよう",
      image: "images/item-contents/robocon/おはよう.jpg"
    },
    {
      videoId: "ymiuHSRQ3qw",
      title: "こんにちは",
      image: "images/item-contents/robocon/こんにちは.jpg"
    },
    {
      videoId: "ymiuHSRQ3qw",
      title: "こんばんは",
      image: "images/item-contents/robocon/こんばんは.jpg"
    },
    {
      videoId: "ymiuHSRQ3qw",
      title: "ありがとう",
      image: "images/item-contents/robocon/ありがとう.jpg"
    },
    {
      videoId: "ymiuHSRQ3qw",
      title: "おわる（おわった）",
      answers: ["おわる", "おわった"],
      image: "images/item-contents/robocon/おわる.jpg"
    },
    {
      videoId: "ymiuHSRQ3qw",
      title: "まだ",
      image: "images/item-contents/robocon/まだ.jpg"
    },
    {
      videoId: "ymiuHSRQ3qw",
      title: "できる（だいじょうぶ）",
      answers: ["できる", "だいじょうぶ"],
      image: "images/item-contents/robocon/できる.jpg"
    },
    {
      videoId: "ymiuHSRQ3qw",
      title: "トイレ",
      image: "images/item-contents/robocon/トイレ.jpg"
    },
    {
      videoId: "ymiuHSRQ3qw",
      title: "なに？どうした？",
      answers: ["なに", "どうした"],
      image: "images/item-contents/robocon/なに、どうした.jpg"
    },
    {
      videoId: "ymiuHSRQ3qw",
      title: "しゅくだい",
      image: "images/item-contents/robocon/宿題.jpg"
    }
  ],

//あいさつ　１４個
  greetings: [
    {
      videoId: "挨拶動画ID1",
      title: "おはよう",
      image: "images/item-contents/greetings/おはよう.jpg"
    },
    {
      videoId: "挨拶動画ID2",
      title: "こんにちは",
      image: "images/item-contents/greetings/こんにちは.jpg"
    },
    {
      videoId: "挨拶動画ID3",
      title: "こんばんは",
      image: "images/item-contents/greetings/こんばんは.jpg"
    },
    {
      videoId: "挨拶動画ID1",
      title: "ありがとう",
      image: "images/item-contents/greetings/ありがとう.jpg"
    },
    {
      videoId: "挨拶動画ID2",
      title: "ごめんなさい",
      image: "images/item-contents/greetings/ごめんなさい.jpg"
    },
    {
      videoId: "挨拶動画ID3",
      title: "ひさしぶり",
      image: "images/item-contents/greetings/ひさしぶり.jpg"
    },
    {
      videoId: "挨拶動画ID1",
      title: "おつかれさま",
      image: "images/item-contents/greetings/おつかれさま.jpg"
    },
    {
      videoId: "挨拶動画ID2",
      title: "げんき？",
      image: "images/item-contents/greetings/げんき.jpg"
    },
    {
      videoId: "挨拶動画ID3",
      title: "よろしくおねがいします",
      image: "images/item-contents/greetings/よろしくおねがいします.jpg"
    },
    {
      videoId: "挨拶動画ID1",
      title: "さようなら",
      image: "images/item-contents/greetings/さようなら.jpg"
    },
    {
      videoId: "挨拶動画ID2",
      title: "またね",
      image: "images/item-contents/greetings/またね.jpg"
    },
    {
      videoId: "挨拶動画ID3",
      title: "きをつけて",
      image: "images/item-contents/greetings/きをつけて.jpg"
    },
    {
      videoId: "挨拶動画ID2",
      title: "おやすみなさい",
      image: "images/item-contents/greetings/おやすみなさい.jpg"
    },
    {
      videoId: "挨拶動画ID3",
      title: "またあいましょう",
      image: "images/item-contents/greetings/またあいましょう.jpg"
    }
  ],

//がっこう　２４個
  school: [
    {
      videoId: "学校動画ID1",
      title: "がっこう",
      image: "images/item-contents/school/がっこう.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "せんせい",
      image: "images/item-contents/school/せんせい.jpg"
    },
    {
      videoId: "学校動画ID3",
      title: "じどう",
      image: "images/item-contents/school/じどう.jpg"
    },
    {
      videoId: "学校動画ID1",
      title: "せいと",
      image: "images/item-contents/school/せいと.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "がくせい",
      image: "images/item-contents/school/がくせい.jpg"
    },
    {
      videoId: "学校動画ID3",
      title: "べんきょう",
      image: "images/item-contents/school/べんきょう.jpg"
    },{
      videoId: "学校動画ID1",
      title: "じゅぎょう",
      image: "images/item-contents/school/じゅぎょう.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "テスト、しけん",
      image: "images/item-contents/school/テスト.jpg"
    },
    {
      videoId: "学校動画ID3",
      title: "きょうしつ",
      image: "images/item-contents/school/きょうしつ.jpg"
    },{
      videoId: "学校動画ID1",
      title: "ともだち",
      image: "images/item-contents/school/ともだち.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "あそぶ",
      image: "images/item-contents/school/あそぶ.jpg"
    },
    {
      videoId: "学校動画ID3",
      title: "やすみ",
      image: "images/item-contents/school/やすみ.jpg"
    },{
      videoId: "学校動画ID1",
      title: "がっこうへいく",
      image: "images/item-contents/school/がっこうへいく.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "がっこうにくる",
      image: "images/item-contents/school/がっこうにくる.jpg"
    },
    {
      videoId: "学校動画ID3",
      title: "（いえへ）かえる",
      image: "images/item-contents/school/（いえへ）かえる.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "ちこく",
      image: "images/item-contents/school/ちこく.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "こくご",
      image: "images/item-contents/school/こくご.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "さんすう",
      image: "images/item-contents/school/さんすう.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "えいご",
      image: "images/item-contents/school/えいご.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "りか",
      image: "images/item-contents/school/りか.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "しゃかい",
      image: "images/item-contents/school/しゃかい.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "たいいく",
      image: "images/item-contents/school/たいいく.jpg"
    },
    {
      videoId: "学校動画ID2",
      title: "おんがく",
      image: "images/item-contents/school/おんがく.jpg"
    }
  ],

//かぞく　１８個
  family: [
    {
      videoId: "家族動画ID1",
      title: "かぞく",
      image: "images/item-contents/family/かぞく.jpg"
    },
    {
      videoId: "家族動画ID2",
      title: "おとうさん",
      image: "images/item-contents/family/おとうさん.jpg"
    },
    {
      videoId: "家族動画ID1",
      title: "おかあさん",
      image: "images/item-contents/family/おかあさん.jpg"
    },
    {
      videoId: "家族動画ID2",
      title: "あに",
      image: "images/item-contents/family/あに.jpg"
    },
    {
      videoId: "家族動画ID1",
      title: "おとうと",
      image: "images/item-contents/family/おとうと.jpg"
    },
    {
      videoId: "家族動画ID2",
      title: "あね",
      image: "images/item-contents/family/あね.jpg"
    },
    {
      videoId: "家族動画ID1",
      title: "いもうと",
      image: "images/item-contents/family/いもうと.jpg"
    },
    {
      videoId: "家族動画ID2",
      title: "おじいさん",
      image: "images/item-contents/family/おじいさん.jpg"
    },
    {
      videoId: "家族動画ID1",
      title: "おばあさん",
      image: "images/item-contents/family/おばあさん.jpg"
    },
    {
      videoId: "家族動画ID2",
      title: "だんなさん",
      image: "images/item-contents/family/だんなさん.jpg"
    },
    {
      videoId: "家族動画ID1",
      title: "おくさん",
      image: "images/item-contents/family/おくさん.jpg"
    },
    {
      videoId: "家族動画ID2",
      title: "こども",
      image: "images/item-contents/family/こども.jpg"
    },
    {
      videoId: "家族動画ID1",
      title: "あかちゃん",
      image: "images/item-contents/family/あかちゃん.jpg"
    },
    {
      videoId: "家族動画ID2",
      title: "むすこ",
      image: "images/item-contents/family/むすこ.jpg"
    },
    {
      videoId: "家族動画ID1",
      title: "むすめ",
      image: "images/item-contents/family/むすめ.jpg"
    },
    {
      videoId: "家族動画ID2",
      title: "おや",
      image: "images/item-contents/family/おや.jpg"
    },
    {
      videoId: "家族動画ID1",
      title: "きょうだい",
      image: "images/item-contents/family/きょうだい.jpg"
    },
    {
      videoId: "家族動画ID2",
      title: "しまい",
      image: "images/item-contents/family/しまい.jpg"
    }
  ],

//スポーツ　１６個
  sports: [
    {
      videoId: "スポーツ動画ID1",
      title: "スポーツ",
      image: "images/item-contents/sports/スポーツ.jpg"
    },
    {
      videoId: "スポーツ動画ID2",
      title: "うんどう",
      image: "images/item-contents/sports/うんどう.jpg"
    },
    {
      videoId: "スポーツ動画ID3",
      title: "たいいく",
      image: "images/item-contents/sports/たいいく.jpg"
    },
    {
      videoId: "スポーツ動画ID3",
      title: "サッカー",
      image: "images/item-contents/sports/サッカー.jpg"
    },
    {
      videoId: "スポーツ動画ID1",
      title: "やきゅう",
      image: "images/item-contents/sports/やきゅう.jpg"
    },
    {
      videoId: "スポーツ動画ID2",
      title: "バスケ",
      image: "images/item-contents/sports/バスケ.jpg"
    },
    {
      videoId: "スポーツ動画ID3",
      title: "バレー",
      image: "images/item-contents/sports/バレー.jpg"
    },
    {
      videoId: "スポーツ動画ID1",
      title: "テニス",
      image: "images/item-contents/sports/テニス.jpg"
    },
    {
      videoId: "スポーツ動画ID2",
      title: "たっきゅう",
      image: "images/item-contents/sports/たっきゅう.jpg"
    },
    {
      videoId: "スポーツ動画ID3",
      title: "りくじょう",
      image: "images/item-contents/sports/りくじょう.jpg"
    },
    {
      videoId: "スポーツ動画ID1",
      title: "すいえい",
      image: "images/item-contents/sports/すいえい.jpg"
    },
    {
      videoId: "スポーツ動画ID2",
      title: "じゅうどう",
      image: "images/item-contents/sports/じゅうどう.jpg"
    },
    {
      videoId: "スポーツ動画ID3",
      title: "からて",
      image: "images/item-contents/sports/からて.jpg"
    },
    {
      videoId: "スポーツ動画ID1",
      title: "けんどう",
      image: "images/item-contents/sports/けんどう.jpg"
    },
    {
      videoId: "スポーツ動画ID2",
      title: "すもう",
      image: "images/item-contents/sports/すもう.jpg"
    },
    {
      videoId: "スポーツ動画ID3",
      title: "ゴルフ",
      image: "images/item-contents/sports/ゴルフ.jpg"
    }
  ],

//たべもの　２９個
  food: [
    {
      videoId: "食べ物動画ID1",
      title: "たべる",
      image: "images/item-contents/food/たべる.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "ごはん",
      image: "images/item-contents/food/ごはん.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "パン",
      image: "images/item-contents/food/パン.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "おにぎり",
      image: "images/item-contents/food/おにぎり.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "にく",
      image: "images/item-contents/food/にく.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "さかな",
      image: "images/item-contents/food/さかな.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "やさい",
      image: "images/item-contents/food/やさい.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "くだもの",
      image: "images/item-contents/food/くだもの.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "りんご",
      image: "images/item-contents/food/りんご.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "ミルク（ぎゅうにゅう）",
      image: "images/item-contents/food/ミルク.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "のむ",
      image: "images/item-contents/food/のむ.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "みず",
      image: "images/item-contents/food/みず.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "おちゃ",
      image: "images/item-contents/food/おちゃ.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "ジュース",
      image: "images/item-contents/food/ジュース.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "コーヒー",
      image: "images/item-contents/food/コーヒー.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "たまご",
      image: "images/item-contents/food/たまご.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "さしみ",
      image: "images/item-contents/food/さしみ.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "すし",
      image: "images/item-contents/food/すし.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "ラーメン",
      image: "images/item-contents/food/ラーメン.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "そば",
      image: "images/item-contents/food/そば.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "うどん",
      image: "images/item-contents/food/うどん.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "カレー",
      image: "images/item-contents/food/カレー.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "みそしる",
      image: "images/item-contents/food/みそしる.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "スープ",
      image: "images/item-contents/food/スープ.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "サラダ",
      image: "images/item-contents/food/サラダ.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "アイスクリーム",
      image: "images/item-contents/food/アイスクリーム.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "ケーキ",
      image: "images/item-contents/food/ケーキ.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "おかし",
      image: "images/item-contents/food/おかし.jpg"
    },
    {
      videoId: "食べ物動画ID1",
      title: "チョコレート",
      image: "images/item-contents/food/チョコレート.jpg"
    }
  ],

//いきもの　２０個
  animal: [
    {
      videoId: "動物動画ID1",
      title: "どうぶつ",
      image: "images/item-contents/animal/どうぶつ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "いぬ",
      image: "images/item-contents/animal/いぬ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "とり",
      image: "images/item-contents/animal/とり.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "むし",
      image: "images/item-contents/animal/むし.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "さかな",
      image: "images/item-contents/animal/さかな.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "ネコ",
      image: "images/item-contents/animal/ネコ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "うさぎ",
      image: "images/item-contents/animal/うさぎ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "うま",
      image: "images/item-contents/animal/うま.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "うし",
      image: "images/item-contents/animal/うし.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "ぶた",
      image: "images/item-contents/animal/ぶた.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "ゾウ",
      image: "images/item-contents/animal/ゾウ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "ライオン",
      image: "images/item-contents/animal/ライオン.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "トラ",
      image: "images/item-contents/animal/トラ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "クマ",
      image: "images/item-contents/animal/クマ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "キリン",
      image: "images/item-contents/animal/キリン.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "サル",
      image: "images/item-contents/animal/サル.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "ゴリラ",
      image: "images/item-contents/animal/ゴリラ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "カエル",
      image: "images/item-contents/animal/カエル.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "ヘビ",
      image: "images/item-contents/animal/ヘビ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "チョウ",
      image: "images/item-contents/animal/チョウ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "カメ",
      image: "images/item-contents/animal/カメ.jpg"
    },
    {
      videoId: "動物動画ID1",
      title: "ニワトリ",
      image: "images/item-contents/animal/ニワトリ.jpg"
    }
  ],

//じかん　１８個
  time: [
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
    {
      videoId: "時間動画ID1",
      title: "今日",
      image: "images/item-contents/time/今日.jpg"
    },
  ],

//ぎもんし　１２個
  question: [
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
    {
      videoId: "疑問詞動画ID1",
      title: "なに",
      image: "images/item-contents/question/なに.jpg"
    },
  ],

//せつぞくし　９個
  connection: [
    {
      videoId: "接続詞動画ID1",
      title: "そして",
      image: "images/item-contents/connection/そして.jpg"
    },
    {
      videoId: "接続詞動画ID1",
      title: "そして",
      image: "images/item-contents/connection/そして.jpg"
    },
    {
      videoId: "接続詞動画ID1",
      title: "そして",
      image: "images/item-contents/connection/そして.jpg"
    },
    {
      videoId: "接続詞動画ID1",
      title: "そして",
      image: "images/item-contents/connection/そして.jpg"
    },
    {
      videoId: "接続詞動画ID1",
      title: "そして",
      image: "images/item-contents/connection/そして.jpg"
    },
    {
      videoId: "接続詞動画ID1",
      title: "そして",
      image: "images/item-contents/connection/そして.jpg"
    },
    {
      videoId: "接続詞動画ID1",
      title: "そして",
      image: "images/item-contents/connection/そして.jpg"
    },
    {
      videoId: "接続詞動画ID1",
      title: "そして",
      image: "images/item-contents/connection/そして.jpg"
    },
    {
      videoId: "接続詞動画ID1",
      title: "そして",
      image: "images/item-contents/connection/そして.jpg"
    },
  ]

};






/* =========================
   ロボコンでよくつかうしゅわ
   YouTube動画IDの設定
========================= */

const roboconVideoIds = {
  "おはよう": "j1Z8ardpXis",
  "こんにちは": "mYXnAAPLxUg",
  "こんばんは": "eB2_K6bEwHk",
  "ありがとう": "6bq5nxxgghE",
  "おわる（おわった）": "UVFzpA01YhA",
  "まだ": "qdbaPcySC0w",
  "できる（だいじょうぶ）": "GZUTTCu_tzA",
  "トイレ": "iTZ9C1MTsLs",
  "なに？どうした？": "ewNMYROynHs",
  "しゅくだい": "EyPVs5cbIZY"
};

// 既存のカテゴリーに動画IDを反映
categoryData.robocon.forEach(function(item) {
  if (roboconVideoIds[item.title]) {
    item.videoId = roboconVideoIds[item.title];
  }
});








// 一覧を表示する関数
function showCategory(categoryKey) {

  const items =
    categoryData[categoryKey];

  itemContents.innerHTML = "";

  items.forEach(function(data) {

    const itemElement =
      document.createElement("div");

    itemElement.classList.add("item");

    itemElement.innerHTML = `
      <div
        class="youtube-box"
        data-video-id="${data.videoId}"
        data-title="${data.title}">

        <img
          src="${data.image}"
          alt="${data.title}の動画を見る"
          class="video-thumbnail">

      </div>

      <p class="item-title">
        ${data.title}
      </p>
    `;

    itemContents.appendChild(itemElement);

  });

}


// ★ページを開いたとき最初にロボコンを表示
showCategory("robocon");







//=========================
// 手話側  「ランダム出題→つぎへ」
//=========================
const quizVideo =
  document.querySelector("#quiz-video");


let currentQuizCategoryKey = "robocon";

let quizRemainingItems = [];

let currentQuizItem = null;

// しゅわクイズの回答履歴
let signResults = [];

// 同じ問題への重複回答を防ぐ
let signAnswered = false;


/* =========================
   クイズ開始
========================= */

function startQuiz() {

  // 回答履歴をリセット
  signResults = [];
  signAnswered = false;

  // 新しいクイズ開始時に回答欄を再表示
  quizAnswerInput.style.display = "";
  quizAnswerButton.style.display = "";

  document.querySelector("#quiz-inline-results").style.display = "none";

  // 選択中カテゴリーの問題をコピー
  quizRemainingItems =
    [...categoryData[currentQuizCategoryKey]];

  // 1問目を出す
  showNextQuiz();
}


/* =========================
   次の問題
========================= */

function showNextQuiz() {

  currentQuizItem = null;
  signAnswered = false;

  quizAnswerInput.value = "";

  quizAnswerTitle.style.display = "none";
  quizAfterButtons.style.display = "none";

  // 全問終了
  
  // 全問終了
  if (quizRemainingItems.length === 0) {

    quizVideo.innerHTML = `
      <img
        src="images/finger-quiz-complete.png"
        alt="このカテゴリーのクイズが完了しました！"
        class="finger-quiz-complete-image">
    `;

    quizVideo.classList.add("quiz-complete");

    quizAnswerArea.style.display = "none";

    // 全問終了後は回答欄と「こたえる」ボタンを非表示
    quizAnswerArea.style.display = "none";
    quizAnswerInput.style.display = "none";
    quizAnswerButton.style.display = "none";

    // 回答後のボタンを非表示
    quizAfterButtons.style.display = "none";

    // 正解数を計算
    const correct = signResults.filter(
      result => result.correct
    ).length;

    // 結果を表示する場所
    const resultsArea =
      document.querySelector("#quiz-inline-results");

    const score =
      document.querySelector("#quiz-inline-score");

    const list =
      document.querySelector("#quiz-inline-list");

    // 正解数を表示
    score.textContent =
      "正解：" + correct + " / " +
      signResults.length + "問";

    // 前回の結果を削除
    list.replaceChildren();

    // 各問題の結果を表示
    signResults.forEach(function(result) {

      const row = document.createElement("div");
      row.className = "quiz-result-row";

      const name = document.createElement("strong");

      name.textContent =
        (result.correct ? "○ " : "× ") + result.title;

      const answer = document.createElement("span");

      answer.textContent =
        "こたえ：" + result.answer;

      row.appendChild(name);
      row.appendChild(answer);

      list.appendChild(row);

    });

    // 結果を自動表示
    resultsArea.style.display = "block";

    return;
  }


  quizVideo.classList.remove("quiz-complete");
  nextQuizButton.style.display = "";

  // ランダムに1問選ぶ
  const randomIndex =
    Math.floor(Math.random() * quizRemainingItems.length);

  currentQuizItem =
    quizRemainingItems.splice(randomIndex, 1)[0];

// 手話の画像と動画再生ボタンを表示
  quizVideo.innerHTML = `
    <img
      src="${currentQuizItem.image}"
      alt="問題の手話画像"
      class="quiz-question-image">

    <div class="image-icon-wrapper">

      <button
        type="button"
        class="video-play-icon"
        aria-label="動画再生">
        ▶
      </button>

      <span class="image-tooltip">
        クリックすると<br>
        動画を再生します
      </span>

    </div>
  `;

  quizAnswerArea.style.display = "flex";
}


















//=========================
// 「こたえる」を押したときの処理
//=========================
quizAnswerButton.addEventListener("click", function() {

  if (!currentQuizItem || signAnswered) {
    return;
  }

  const answer = quizAnswerInput.value.trim();

  if (answer === "") {
    alert("こたえを いれてね！");
    return;
  }

  signAnswered = true;

  const isCorrect = currentQuizItem.answers
  ? currentQuizItem.answers.includes(answer)
  : answer === currentQuizItem.title;

  // 回答履歴を保存
  signResults.push({
    answer: answer,
    title: currentQuizItem.title,
    correct: isCorrect
  });

  // 回答欄を非表示
  quizAnswerArea.style.display = "none";


// 正しい答えと正誤画像を表示
showQuizAnswerWithImage(
  quizAnswerTitle,
  currentQuizItem.title,
  isCorrect
);


  // 「けっかをみる」「つぎへ」を表示
  quizAfterButtons.style.display = "flex";

});




// ==============================
// 「つぎへ」で次の問題を出すときは、状態を元に戻して、次の問題を出す処理
// ==============================
nextQuizButton.addEventListener(
  "click",
  function(event) {

    event.preventDefault();


    // 次の問題を表示
    showNextQuiz();


    // 次の問題があるときだけ回答欄を表示
    quizAnswerArea.style.display =
    currentQuizItem ? "flex" : "none";


    // 正解を非表示
    quizAnswerTitle.style.display =
      "none";


    // 2つのボタンを非表示
    quizAfterButtons.style.display =
      "none";


    // 入力内容を空にする
    quizAnswerInput.value = "";

  }
);


// ==============================
// しゅわクイズの結果表示
// ==============================


viewResultsButton.addEventListener("click", function(event) {
  event.preventDefault();

  const correct =
    signResults.filter(result => result.correct).length;

  const score = document.querySelector("#quiz-result-score");
  const list = document.querySelector("#quiz-result-list");

  score.textContent =
    "正解：" + correct + " / " +
    signResults.length + "問";

  list.innerHTML = "";

  signResults.forEach(function(result) {
    const row = document.createElement("div");
    row.className = "quiz-result-row";

    const name = document.createElement("strong");
    name.textContent =
      (result.correct ? "○ " : "× ") + result.title;

    const answer = document.createElement("span");
    answer.textContent = "こたえ：" + result.answer;

    row.appendChild(name);
    row.appendChild(answer);
    list.appendChild(row);
  });

  document.querySelector("#quiz-result-modal")
    .classList.add("is-open");
});

// モーダルを閉じる
function closeQuizResultModal() {
  document.querySelector("#quiz-result-modal")
    .classList.remove("is-open");
}

document.querySelector("#quiz-result-close")
  .addEventListener("click", closeQuizResultModal);

document.querySelector("#quiz-result-done")
  .addEventListener("click", closeQuizResultModal);

// モーダルの外側をクリックして閉じる
document.querySelector("#quiz-result-modal")
  .addEventListener("click", function(event) {
    if (event.target === this) {
      closeQuizResultModal();
    }
  });

// Escキーでも閉じる
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeQuizResultModal();
  }
});










// ==============================
// 手話検索
// ==============================


// 共通：手話を表示
function showItems(items) {

  itemContents.innerHTML = "";

  items.forEach(function(data) {

    const itemElement =
      document.createElement("div");

    itemElement.classList.add("item");

    itemElement.innerHTML = `
      <div
        class="youtube-box"
        data-video-id="${data.videoId}"
        data-title="${data.title}">

        <img
          src="${data.image}"
          alt="${data.title}の画像を拡大表示"
          class="video-thumbnail"
          data-image-src="${data.image}"
          data-image-title="${data.title}">

        <div class="image-icon-wrapper">

          <button
            type="button"
            class="video-play-icon"
            aria-label="動画再生">
            ▶
          </button>

          <span class="image-tooltip">
            クリックすると<br>
            動画を再生します
          </span>

        </div>

      </div>

      <p class="item-title">
        ${data.title}
      </p>
    `;

    itemContents.appendChild(itemElement);

  });

}



// カテゴリー表示
function showCategory(categoryKey) {

  const items =
    categoryData[categoryKey];

  showItems(items);

}


// 検索
function searchSign() {

  const keyword =
    signSearchInput.value.trim();


  // 何も入力されていない場合
  if (keyword === "") {

    return;
  }


  // 現在選択中カテゴリーのデータ
  const items =
    categoryData[
      currentSignCategoryKey
    ];


  // 念のため
  if (!items) {
    return;
  }


  // 現在のカテゴリー内だけ検索
  const searchResults =
    items.filter(function(data) {

      return data.title.includes(
        keyword
      );

    });


  // 見つからなかった場合
  if (searchResults.length === 0) {

    itemContents.innerHTML = `
      <p class="no-result">
        「${keyword}」は
        みつかりませんでした。
      </p>
    `;

    return;
  }


  // 検索結果を表示
  showItems(
    searchResults
  );

}





// ==============================
// 「けんさく」ボタンを押したとき
// ==============================

signSearchButton.addEventListener("click", function() {

  searchSign();

});


// 
// Enterキーを押したとき
// 
signSearchInput.addEventListener("keydown", function(event) {

  if (event.key === "Enter") {

    searchSign();

  }

});










//=========================
//   右側カテゴリーをクリックしたときの処理
//=========================
categoryItems.forEach(function(item) {

  item.addEventListener("click", function() {

    // 未完成カテゴリーの場合
    if (item.classList.contains("category-incomplete")) {

      // モーダルを表示する
      incompleteModal.showModal();

      return;

    }

    // 全カテゴリーからactiveを外す
    categoryItems.forEach(function(button) {
      button.classList.remove("active");
    });

    // クリックしたカテゴリーだけactive
    item.classList.add("active");


// =========================
// 学習画面
// =========================

  // しらべる・クイズを表示
  modeSwitch.style.display =
    "flex";

  // しらべる画面を表示
  //searchScreen.style.display =
  //  "block";

  //quizScreen.style.display =
  //  "none";



    // 選択されたカテゴリーを取得
      const categoryKey =
        item.dataset.category;

    // 左上にはカテゴリー名だけを表示（吹き出しの文章は含めない）
    const categoryName = Array.from(item.childNodes)
      .filter(node => node.nodeType === Node.TEXT_NODE)
      .map(node => node.textContent)
      .join("")
      .replace(/\s+/g, "");
    modeSwitch.dataset.category = categoryName;


    modeSwitch.classList.remove("show-incomplete");

    // 現在選択中のカテゴリーを保存
    // 検索用
    currentSignCategoryKey =
      categoryKey;
    // クイズ用
    currentQuizCategoryKey =
      categoryKey;

        // 今「クイズ」が選ばれている場合
    if (quizButton.classList.contains("active")) {

      // クイズ画面のままにする
      quizScreen.style.display = "block";
      searchScreen.style.display = "none";
      searchArea.style.display = "none";

      // 新しいカテゴリーでクイズを開始
      startQuiz();

    } else {

      // 「しらべる」が選ばれている場合
      searchScreen.style.display = "block";
      quizScreen.style.display = "none";
      searchArea.style.display = "block";

    }





    // そのカテゴリーのデータを取得
    const items =
      categoryData[categoryKey];


    // 一度、中身を空にする
    itemContents.innerHTML = "";


    // 新しいitemを作る
    items.forEach(function(data) {

      const itemElement =
        document.createElement("div");

      itemElement.classList.add("item");


      itemElement.innerHTML = `
        <div
          class="youtube-box"
          data-video-id="${data.videoId}"
          data-title="${data.title}">

          <img
            src="${data.image}"
            alt="${data.title}の画像を拡大表示"
            class="video-thumbnail"
            data-image-src="${data.image}"
            data-image-title="${data.title}">

              <div class="image-icon-wrapper">

                <button
                  type="button"
                  class="video-play-icon"
                  aria-label="動画再生">
                  ▶
                </button>

                <span class="image-tooltip">
                  クリックすると<br>
                  動画を再生します
                </span>

              </div>

        </div>

        <p class="item-title">
          ${data.title}
        </p>
      `;


      itemContents.appendChild(itemElement);

    });

  });

});





//=========================
// 指文字側の「しらべる／クイズ」
//=========================

// 「しらべる」をクリック
fingerSearchButton.addEventListener("click", function() {

  // ボタン
  fingerSearchButton.classList.add("active");
  fingerQuizButton.classList.remove("active");

  // 画面
  fingerSearchScreen.style.display = "block";
  fingerQuizScreen.style.display = "none";

  // 選択中のカテゴリーに応じて表示
  if (currentFingerCategoryKey === "chart") {

    // ゆびもじひょう
    fingerChart.style.display = "block";
    fingerItemContents.style.display = "none";
    fingerItemSearchArea.style.display = "none";

  } else {

    // おともだち・せんせい
    fingerChart.style.display = "none";
    fingerItemContents.style.display = "grid";
    fingerItemSearchArea.style.display = "flex";

  }

});


// 「クイズ」をクリック
fingerQuizButton.addEventListener("click", function() {

  // ボタン
  fingerQuizButton.classList.add("active");
  fingerSearchButton.classList.remove("active");

  // 画面
  fingerSearchScreen.style.display = "none";
  fingerQuizScreen.style.display = "block";

  // 指文字クイズを開始
  startFingerQuiz();

});



//=========================
//   「ゆびもじひょう／おともだち／せんせい」のactive処理
//=========================
fingerCategoryItems.forEach(function(item) {

  item.addEventListener(
    "click",
    function() {

      // クリックされたカテゴリーを取得
const categoryKey = item.dataset.category;

    
// 選択したカテゴリーを保存
currentFingerCategoryKey = categoryKey;

if (categoryKey === "chart") {

  // 指文字表を表示
  fingerSearchButton.classList.add("active");
  fingerQuizButton.classList.remove("active");

  fingerSearchScreen.style.display = "block";
  fingerQuizScreen.style.display = "none";

  fingerChart.style.display = "block";
  fingerItemContents.style.display = "none";
  fingerItemSearchArea.style.display = "none";

} else {

  // 名詞カテゴリーはクイズ画面を表示
  fingerQuizButton.classList.add("active");
  fingerSearchButton.classList.remove("active");

  fingerSearchScreen.style.display = "none";
  fingerQuizScreen.style.display = "block";
  fingerItemSearchArea.style.display = "none";

}


    // 全カテゴリーからactiveを外す
    fingerCategoryItems.forEach(function(button) {
      button.classList.remove("active");
    });

    // クリックしたカテゴリーだけactive
    item.classList.add("active");



      // =========================
      // 案内画面 → 学習画面
      // =========================

      fingerCategoryGuide.style.display =
        "none";

      fingerModeSwitch.style.display =
        "none";


      // 全ボタンからactiveを外す
      fingerCategoryItems.forEach(
        function(button) {

          button.classList.remove(
            "active"
          );

        }
      );


      // クリックしたものをactive
      item.classList.add(
        "active"
      );


      // 説明文を変更
      if (categoryKey === "chart") {
        fingerSubtitle.innerHTML =
          "画像をクリックすると、<br>" +
          "指文字を拡大表示できます。";
      }

      
      // 現在選択中のカテゴリーを保存
      currentFingerCategoryKey =
        categoryKey;

        if (fingerQuizButton.classList.contains("active")) {

        // クイズ画面のまま
        fingerQuizScreen.style.display = "block";
        fingerSearchScreen.style.display = "none";
        fingerItemSearchArea.style.display = "none";

        // 新しいカテゴリーで指文字クイズを開始
        startFingerQuiz();

      } else {

        // しらべる画面のまま
        fingerSearchScreen.style.display = "block";
        fingerQuizScreen.style.display = "none";

      }


      // 表示名取得
       const categoryName =
         item.textContent.trim();


      // 左上のカテゴリー名変更
      fingerModeSwitch.dataset.category =
        categoryName;



      // =========================
      // 「ゆびもじひょう」の処理
      // =========================

      if (categoryKey === "chart") {

        fingerChart.style.display =
          "block";

        fingerItemContents.style.display =
          "none";

        fingerItemSearchArea.style.display =
          "none";

        fingerItemSearchInput.value =
          "";

        return;
      }





// =========================
// 指文字
// おともだち・せんせい検索
// =========================

function searchFingerItems() {

  const keyword =
    fingerItemSearchInput.value.trim();


  // 何も入力されていない
  if (keyword === "") {

    showFingerItems(
      fingerCategoryData[
        currentFingerCategoryKey
      ]
    );

    return;
  }


  // 現在選択中カテゴリーのデータ
  const items =
    fingerCategoryData[
      currentFingerCategoryKey
    ];


  // 検索
  const searchResults =
    items.filter(function(data) {

      return data.title.includes(
        keyword
      );

    });


  // 見つからなかった
  if (searchResults.length === 0) {

    fingerItemContents.innerHTML = `
      <p class="no-result">
        「${keyword}」は
        みつかりませんでした。
      </p>
    `;

    return;
  }


  // 検索結果を表示
  showFingerItems(
    searchResults
  );
}




// 指文字側 「けんさく」ボタンとEnterキー
fingerItemSearchInput.addEventListener(
  "keydown",
  function(event) {

    if (event.key === "Enter") {

      searchFingerItems();

    }

  }
);






      // =========================
      // おともだち・せんせい
      // =========================

      fingerChart.style.display =
        "none";

      fingerItemContents.style.display =
        "grid";

      /* 検索欄は「しらべる」モードだけ表示 */
      fingerItemSearchArea.style.display =
        fingerQuizButton.classList.contains("active") ? "none" : "flex";

      /* 前の検索文字を消す */
      fingerItemSearchInput.value =
        "";

      showFingerItems(
        fingerCategoryData[categoryKey]
      );

    }
  );

});


// =========================
// 指文字
// おともだち・せんせい検索
// =========================

function searchFingerItems() {

  const keyword =
    fingerItemSearchInput.value.trim();


  // 現在のカテゴリー
  const items =
    fingerCategoryData[
      currentFingerCategoryKey
    ];


  // 念のため
  if (!items) {
    return;
  }


  // 何も入力されていない
  if (keyword === "") {

    showFingerItems(
      items
    );

    return;
  }


  // 検索
  const searchResults =
    items.filter(function(data) {

      return data.title.includes(
        keyword
      );

    });


  // 見つからなかった
  if (searchResults.length === 0) {

    fingerItemContents.innerHTML = `
      <p class="no-result">
        「${keyword}」は
        みつかりませんでした。
      </p>
    `;

    return;
  }


  // 検索結果
  showFingerItems(
    searchResults
  );

}


//=========================
//   以下のコードで静止画像をクリックするとモーダルが開く。
//=========================
itemContents.addEventListener("click", function(event) {

  // =========================
  // 左上の画像アイコンをクリック
  // =========================
  const imageIcon =
      event.target.closest(".video-thumbnail");


  if (imageIcon) {

    const imageSrc =
      imageIcon.dataset.imageSrc;

    const imageTitle =
      imageIcon.dataset.imageTitle;

    modalImage.src =
      imageSrc;

    modalImage.alt =
      imageTitle;

    imageModalTitle.textContent =
      imageTitle;

    imageModal.style.display =
      "flex";

    // ここが重要
    return;
  }

















  // =========================
  // 通常の手話画像をクリック
  // → YouTube動画
  // =========================
  const box =
    event.target.closest(".youtube-box");


  // youtube-boxではなければ何もしない
  if (!box) {
    return;
  }


  // YouTube動画ID
  const videoId =
    box.dataset.videoId;


  // タイトル
  const title =
    box.dataset.title;


  // iframeを作成
  const iframe =
    document.createElement("iframe");


  iframe.src =
    "https://www.youtube.com/embed/"
    + videoId
    + "?autoplay=1&mute=1&playsinline=1";


  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";


  iframe.allowFullscreen = true;


  // 前の動画を消す
  modalYoutube.innerHTML = "";


  // iframeを追加
  modalYoutube.appendChild(iframe);


  // タイトル
  modalTitle.textContent =
    title;


  // モーダル表示
  videoModal.style.display =
    "flex";

});




// =========================
// 静止画像：×で閉じる
// =========================
imageModalClose.addEventListener(
  "click",
  function() {

    imageModal.style.display =
      "none";

    modalImage.src = "";
  }
);


// =========================
// 静止画像：背景で閉じる
// =========================

imageModal.addEventListener(
  "click",
  function(event) {

    if (event.target === imageModal) {

      imageModal.style.display =
        "none";

      modalImage.src = "";
    }

  }
);







//=========================
// 手話  動画モーダル：×で閉じる
//=========================
modalClose.addEventListener("click", function() {

  videoModal.style.display = "none";

  // 動画を停止するためにiframeを削除
  modalYoutube.innerHTML = "";

});



// =========================
// 手話  動画モーダル：背景で閉じる
// =========================

videoModal.addEventListener("click", function(event) {

  if (event.target === videoModal) {

    videoModal.style.display = "none";

    modalYoutube.innerHTML = "";

  }

});




// =========================
// 指文字側の指文字表のホットスポットをクリックしたときの処理
// =========================
const fingerChart =
  document.querySelector("#finger-chart");

const fingerItemContents =
  document.querySelector("#finger-item-contents");



// =========================
// 指文字表をクリックすると対応する画像を表示
// =========================
fingerChart.addEventListener("click", function(event) {

  const hotspot = event.target.closest(".finger-hotspot");

  if (!hotspot) {
    return;
  }

  // クリックした指文字の名前を取得
  const letter = hotspot.dataset.letter;

  if (!letter) {
    return;
  }

  // 指文字の名前と同じPNG画像を指定
  const imagePath =
    "Fingerspelling/" + encodeURIComponent(letter) + ".png";

  // 画像モーダルに表示
  modalImage.src = imagePath;
  modalImage.alt = letter + "の指文字";

  // タイトル
  imageModalTitle.textContent = letter;

  // 画像モーダルを開く
  imageModal.style.display = "flex";

});





/* =========================
   指文字クイズ用の名詞リスト
========================= */

const fingerQuizWords = {



food: [
  "りんご",
  "ばなな",
  "いちご",
  "みかん",
  "すいか",
  "ぱん",
  "ごはん",
  "かれー",
  "らーめん",
  "あいす"
],

animal: [
  "ねこ",
  "いぬ",
  "うさぎ",
  "きりん",
  "たぬき",
  "ぞう",
  "らいおん",
  "ぱんだ",
  "さる",
  "くま"
],

job: [
  "いしゃ",
  "かしゅ",
  "せんせい",
  "かんごし",
  "けいさつかん",
  "しょうぼうし",
  "うんてんしゅ",
  "りょうりにん",
  "ぱいろっと",
  "さっかーせんしゅ"
],

country: [
  "にほん",
  "かんこく",
  "ふらんす",
  "どいつ",
  "いたりあ",
  "あめりか",
  "ちゅうごく",
  "いぎりす",
  "おーすとらりあ",
  "ぶらじる"
],

geography: [
  "おきなわ",
  "とうきょう",
  "おおさか",
  "きょうと",
  "なら",
  "ほっかいどう",
  "ふくおか",
  "ひろしま",
  "なごや",
  "ふじさん",
  "おきなわし"
]


};





// =========================
// 指文字クイズを開始する関数
// =========================
let currentFingerCategoryKey = 'chart';
// 学習画面と同じDOMを維持し、動画と回答状態だけを更新する。
const fingerQuizVideo = document.querySelector('#finger-quiz-video');
const fingerAnswerArea = document.querySelector('#finger-quiz-answer-area');
const fingerAnswerInput = document.querySelector('#finger-quiz-answer-input');
const fingerAnswerTitle = document.querySelector('#finger-quiz-answer-title');
const fingerAfterButtons = document.querySelector('#finger-quiz-after-buttons');
const fingerNextButton = document.querySelector('#finger-next-quiz-button');
let fingerRemainingItems = [];
let fingerCurrentItem = null;
let fingerResults = [];
let fingerAnswered = false;


function startFingerQuiz() {

  // 前回のクイズ結果を非表示
  document.querySelector(
    "#finger-quiz-inline-results"
  ).style.display = "none";

  let items = [];


// 選択されたカテゴリーの単語を取得する
let allWords = [];

if (currentFingerCategoryKey === "chart") {

  // 指文字表：すべての名詞から出題
  allWords = Object.values(fingerQuizWords).flat();

} else {

  // それぞれのカテゴリーから出題
  allWords = fingerQuizWords[currentFingerCategoryKey] || [];

}


// 同じ単語が重複しないようにする
const uniqueWords = [...new Set(allWords)];

// 単語をランダムに並べ替える
uniqueWords.sort(function() {
  return Math.random() - 0.5;
});

// 最大10問を作成する
items = uniqueWords.slice(0, 10).map(function(word) {
  return {
    title: word,
    letters: Array.from(word)
  };
});


  fingerRemainingItems = [...items];
  fingerResults = [];

  fingerItemSearchArea.style.display = "none";



  
const fingerQuizSubtitle =


  document.querySelector("#finger-quiz-subtitle");

if (currentFingerCategoryKey === "chart") {
  fingerQuizSubtitle.innerHTML =
    "下の指文字を順番に読んで、" +
    "答えを入力してください。<br>" +
    "※ひらがなで入力してください。";
} else {
  fingerQuizSubtitle.innerHTML =
    "下の動画に表示される指文字を見て、" +
    "答えを入力してください。<br>" +
    "※ひらがなで入力してください。";
}

  showNextFingerQuiz();
}






function showNextFingerQuiz() {

  fingerCurrentItem = null;
  fingerAnswered = false;

  fingerAnswerInput.value = "";
  fingerAnswerTitle.style.display = "none";
  fingerAfterButtons.style.display = "none";

  // 全問終了
  if (!fingerRemainingItems.length) {

    fingerQuizVideo.innerHTML = `
      <img
        src="images/finger-quiz-complete.png"
        alt="このカテゴリーのクイズが完了しました！"
        class="finger-quiz-complete-image">
    `;

    fingerQuizVideo.classList.add("quiz-complete");

    fingerAnswerArea.style.display = "none";
    fingerAfterButtons.style.display = "none";
    fingerNextButton.style.display = "none";

    // 正解数を計算
    const correct = fingerResults.filter(
      result => result.correct
    ).length;

    // 結果を表示する場所
    const resultsArea =
      document.querySelector("#finger-quiz-inline-results");

    const score =
      document.querySelector("#finger-quiz-inline-score");

    const list =
      document.querySelector("#finger-quiz-inline-list");

    // 正解数を表示
    score.textContent =
      "正解：" + correct + " / " +
      fingerResults.length + "問";

    // 前回の結果を削除
    list.replaceChildren();

    // 各問題の結果を表示
    fingerResults.forEach(function(result) {

      const row = document.createElement("div");
      row.className = "quiz-result-row";

      const name = document.createElement("strong");

      name.textContent =
        (result.correct ? "○ " : "× ") + result.title;

      const answer = document.createElement("span");

      answer.textContent =
        "こたえ：" + result.answer;

      row.appendChild(name);
      row.appendChild(answer);

      list.appendChild(row);

    });

    // 結果を自動表示
    resultsArea.style.display = "block";

    return;
      }

  fingerQuizVideo.classList.remove("quiz-complete");
  fingerNextButton.style.display = "";

  // 次の問題をランダムに選択
  const randomIndex =
    Math.floor(Math.random() * fingerRemainingItems.length);

  fingerCurrentItem =
    fingerRemainingItems.splice(randomIndex, 1)[0];


  // 指文字画像を表示する
  const imageArea = document.createElement("div");
  imageArea.className = "finger-random-quiz-images";

  fingerCurrentItem.letters.forEach(function(letter) {

    const img = document.createElement("img");

    img.src =
      "Fingerspelling/" +
      encodeURIComponent(letter) +
      ".png";

    img.alt = "指文字クイズの画像";
    img.loading = "eager";

    imageArea.appendChild(img);

  });

  fingerQuizVideo.replaceChildren(imageArea);


  fingerAnswerArea.style.display = "flex";
}




function answerFingerQuiz() {

  if (!fingerCurrentItem || fingerAnswered) return;

  const answer = fingerAnswerInput.value.trim();

  if (!answer) {
    alert("こたえを いれてね！");
    return;
  }

  fingerAnswered = true;

  // 正解かどうかを判定
  const isCorrect =
    answer === fingerCurrentItem.title;

  // 回答履歴を保存
  fingerResults.push({
    answer: answer,
    title: fingerCurrentItem.title,
    correct: isCorrect
  });

  // 回答欄を非表示
  fingerAnswerArea.style.display = "none";

  // 正誤画像と正しい答えを表示
  showQuizAnswerWithImage(
    fingerAnswerTitle,
    fingerCurrentItem.title,
    isCorrect
  );

  // 「けっかをみる」「つぎへ」を表示
  fingerAfterButtons.style.display = "flex";
}




document.querySelector('#finger-quiz-answer-button').addEventListener('click', answerFingerQuiz);
fingerAnswerInput.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing) answerFingerQuiz();
});
fingerNextButton.addEventListener('click', event => {
  event.preventDefault();
  showNextFingerQuiz();
});


/* =========================
   ゆびもじクイズの結果表示
========================= */

document.querySelector("#finger-view-results-button")
  .addEventListener("click", function(event) {

    event.preventDefault();

    // 正解数を数える
    const correct =
      fingerResults.filter(result => result.correct).length;

    // 既存のクイズ結果モーダルを取得
    const score =
      document.querySelector("#quiz-result-score");

    const list =
      document.querySelector("#quiz-result-list");

    // 正解数を表示
    score.textContent =
      "正解：" +
      correct +
      " / " +
      fingerResults.length +
      "問";

    // 前回の結果を消去
    list.innerHTML = "";

    // 各問題の結果を表示
    fingerResults.forEach(function(result) {

      const row = document.createElement("div");
      row.className = "quiz-result-row";

      const name = document.createElement("strong");
      name.textContent =
        (result.correct ? "○ " : "× ") + result.title;

      const answer = document.createElement("span");
      answer.textContent = "こたえ：" + result.answer;

      row.appendChild(name);
      row.appendChild(answer);

      list.appendChild(row);

    });

    // モーダルを開く
    document.querySelector("#quiz-result-modal")
      .classList.add("is-open");

  });





// =========================
// 「おともだち」「せんせい」のアイテムを作る関数
// =========================



function showFingerItems(items) {

  fingerItemContents.innerHTML = "";

items.forEach(function(data) {

    const itemElement = document.createElement("div");
    itemElement.className = "finger-item";

    // せんせいは最後の4文字を1枚の画像にする
    const letters = data.title.endsWith("せんせい")
      ? [
          ...Array.from(data.title.slice(0, -4)),
          "せんせい"
        ]
      : Array.from(data.title);

    // 指文字画像の一覧
    const images = letters.map(function(letter) {
      return {
        letter: letter,
        src: "Fingerspelling/" +
          encodeURIComponent(letter) + ".png"
      };
    });

    // 画像全体の外枠
    const imageWrapper = document.createElement("div");
    imageWrapper.className = "finger-image-wrapper";

    // 動画を開くボタン
    const imageButton = document.createElement("button");
    imageButton.type = "button";
    imageButton.className = "finger-image-button";

    imageButton.setAttribute(
      "aria-label",
      data.title + "の動画を見る"
    );

    const imageArea = document.createElement("div");
    imageArea.className = "finger-spelling-images";

    images.forEach(function(image) {

      const img = document.createElement("img");

      img.src = image.src;
      img.alt = image.letter + "の指文字";
      img.className = "finger-letter-image";
      img.loading = "lazy";

      imageArea.appendChild(img);

    });

    imageButton.appendChild(imageArea);

    // 指文字画像をクリック → YouTube動画
    imageButton.addEventListener("click", function() {

      const iframe = document.createElement("iframe");

      iframe.src =
        "https://www.youtube.com/embed/" +
        encodeURIComponent(data.videoId) +
        "?autoplay=1&mute=1&playsinline=1";

      iframe.title = data.title + "の動画";

      iframe.allow =
        "accelerometer; autoplay; clipboard-write; " +
        "encrypted-media; gyroscope; picture-in-picture";

      iframe.allowFullscreen = true;

      modalYoutube.replaceChildren(iframe);

      modalTitle.textContent = data.title;

      videoModal.style.display = "flex";

    });

    // 左上の画像表示アイコン
    const iconWrapper = document.createElement("div");
    iconWrapper.className = "finger-image-icon-wrapper";

    const imageIcon = document.createElement("button");
    imageIcon.type = "button";
    imageIcon.className = "finger-image-open-button";

    imageIcon.setAttribute(
      "aria-label",
      data.title + "の指文字画像を拡大表示"
    );

    const iconImage = document.createElement("img");
    iconImage.src = "images/画像表示.png";
    iconImage.alt = "";
    iconImage.className = "image-display-icon";

    imageIcon.appendChild(iconImage);

    const tooltip = document.createElement("span");
    tooltip.className = "image-tooltip";
    tooltip.innerHTML =
      "クリックすると<br>がぞうがひらくよ！";

    iconWrapper.appendChild(imageIcon);
    iconWrapper.appendChild(tooltip);

    // 左上アイコン → 指文字画像モーダル
    imageIcon.addEventListener("click", function(event) {

      event.stopPropagation();

      openFingerSpellingModal(data.title, images);

    });

    // 画像全体を組み立てる
    imageWrapper.appendChild(imageButton);
    imageWrapper.appendChild(iconWrapper);

    // 名前
    const title = document.createElement("p");
    title.className = "finger-item-title";
    title.textContent = data.title;

    itemElement.appendChild(imageWrapper);
    itemElement.appendChild(title);

    fingerItemContents.appendChild(itemElement);

  });

}



// =========================
// 指文字専用モーダル
// =========================

const fingerSpellingModal =
  document.querySelector("#finger-spelling-modal");

const fingerModalImages =
  document.querySelector("#finger-modal-images");

const fingerModalClose =
  document.querySelector("#finger-modal-close");


// モーダルを開く
function openFingerSpellingModal(title, images) {

  fingerModalImages.innerHTML = "";
  //fingerModalTitle.textContent = title;

  images.forEach(function(image) {

    const letterItem = document.createElement("div");
    letterItem.className = "finger-modal-letter-item";

    const img = document.createElement("img");
    img.src = image.src;
    img.alt = image.letter + "の指文字";

    const letterText = document.createElement("p");
    letterText.textContent = image.letter;

    letterItem.appendChild(img);
    letterItem.appendChild(letterText);

    fingerModalImages.appendChild(letterItem);

  });

  fingerSpellingModal.style.display = "flex";
}


// モーダルを閉じる
function closeFingerSpellingModal() {
  fingerSpellingModal.style.display = "none";
}


// ×ボタンで閉じる
fingerModalClose.addEventListener(
  "click",
  closeFingerSpellingModal
);


// モーダルの外側をクリックすると閉じる
fingerSpellingModal.addEventListener("click", function(event) {
  if (event.target === fingerSpellingModal) {
    closeFingerSpellingModal();
  }
});


// Escキーで閉じる
document.addEventListener("keydown", function(event) {
  if (
    event.key === "Escape" &&
    fingerSpellingModal.style.display === "flex"
  ) {
    closeFingerSpellingModal();
  }
});








// =========================
// 指文字用   「おともだち」「せんせい」動画をクリックして既存のYouTubeモーダルを開く処理
// アイコンをクリックしたら手話側と同じ静止画像モーダルを開く
// =========================
fingerItemContents.addEventListener(
  "click",
  function(event) {

    // =========================
    // 画像表示アイコンをクリック
    // =========================

    const imageIcon =
      event.target.closest(
        ".image-display-icon"
      );

    if (imageIcon) {

      const imageSrc =
        imageIcon.dataset.imageSrc;

      const imageTitle =
        imageIcon.dataset.imageTitle;


      // 静止画像モーダルに画像を表示
      modalImage.src =
        imageSrc;

      modalImage.alt =
        imageTitle;

      imageModalTitle.textContent =
        imageTitle;

      imageModal.style.display =
        "flex";


      // ここで処理終了
      // YouTubeモーダルの処理には進まない
      return;
    }


    // =========================
    // 通常の静止画像をクリック
    // =========================

    const box =
      event.target.closest(
        ".finger-youtube-box"
      );

    if (!box) {
      return;
    }


    const videoId =
      box.dataset.videoId;

    const title =
      box.dataset.title;


    const iframe =
      document.createElement(
        "iframe"
      );

    iframe.src =
      "https://www.youtube.com/embed/"
      + videoId
      + "?autoplay=1&mute=1&playsinline=1";

    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";

    iframe.allowFullscreen =
      true;


    modalYoutube.innerHTML =
      "";

    modalYoutube.appendChild(
      iframe
    );

    modalTitle.textContent =
      title;

    videoModal.style.display =
      "flex";

  }
);





// ===============================
// コンピューターとしりとり
// ===============================

// HTMLの部品を取得
const shiritoriStartArea = document.querySelector(
  "#finger-shiritori-start-area"
);

const shiritoriStartButton = document.querySelector(
  "#finger-shiritori-start-button"
);

const shiritoriGame = document.querySelector(
  "#finger-shiritori-game"
);

const shiritoriWord = document.querySelector(
  "#finger-shiritori-word"
);

const shiritoriMessage = document.querySelector(
  "#finger-shiritori-message"
);

const shiritoriInput = document.querySelector(
  "#finger-shiritori-input"
);

const shiritoriAnswerButton = document.querySelector(
  "#finger-shiritori-answer-button"
);

const shiritoriHistory = document.querySelector(
  "#finger-shiritori-history"
);

const shiritoriRestartButton = document.querySelector(
  "#finger-shiritori-restart-button"
);

const shiritoriBackButton = document.querySelector(
  "#finger-shiritori-back-button"
);





// ===============================
// 単語を指文字画像で表示する
// ===============================

function showShiritoriImages(word) {

  // 画像を表示する場所を取得
  const imageArea = document.querySelector(
    "#finger-shiritori-images"
  );

  // 前に表示した画像を削除
  imageArea.innerHTML = "";

  // 単語を1文字ずつ分ける
  const letters = Array.from(word);

  // 1文字ずつ処理する
  letters.forEach(function(letter) {

    // 1文字分の枠を作成
    const letterBox = document.createElement("div");
    letterBox.classList.add("shiritori-letter");

    // 指文字画像を作成
    const image = document.createElement("img");

    // 画像ファイルの場所
    image.src = "Fingerspelling/" + letter + ".png";
    image.alt = "指文字「" + letter + "」";

    // 画像が見つからない場合
    image.onerror = function() {

      // 代わりの文字表示を作成
      const missing = document.createElement("div");
      missing.classList.add("missing-image");
      missing.textContent = "画像を準備中";

      // 画像を代替表示に置き換える
      image.replaceWith(missing);

    };


    // 枠の中に画像を入れる
    letterBox.appendChild(image);


    // 画面に追加する
    imageArea.appendChild(letterBox);

  });

}



// コンピューターが使える単語
const computerWords = [
  "ごりら", "ごま", "ごぼう",
  "らっぱ", "らくだ", "らいおん",
  "ぱんだ", "ぱせり",
  "だるま", "だいこん",
  "まくら", "まめ", "まぐろ",
  "ろば", "ろけっと",
  "とまと", "とけい", "とら",
  "いぬ", "いちご", "いす",
  "すいか", "すずめ",
  "かめ", "かさ", "かえる",
  "るすばん", "るびー",
  "びわ", "びーだま",
  "わに", "わかめ",
  "にわとり", "にく",
  "くま", "くじら", "くるま",
  "めだか", "めがね",
  "ねこ", "ねずみ",
  "みかん", "みず", "みみ",
  "ずこう", "ずぼん",
  "うさぎ", "うし", "うま",
  "ぎんこう", "ぎたー",
  "たぬき", "たまご",
  "きつね", "きりん",
  "りす", "りんご", "りぼん",
  "そら", "そば",
  "ばなな", "ばけつ",
  "なす", "なべ",
  "べんとう", "べると",
  "おに", "おさら", "おかし",
  "しろくま", "しんぶん",
  "ぶた", "ぶどう",
  "てがみ", "てれび",
  "こあら", "こま",
  "あひる", "あめ"
];

// 使った単語を保存する配列
let shiritoriWords = [];

// ゲームが終了したかどうか
let shiritoriFinished = false;

// しりとりの最後の文字を取得する
function getShiritoriLastLetter(word) {

  let lastLetter = word.slice(-1);

  // 長音符は直前の文字を使う簡易ルール
  if (lastLetter === "ー" && word.length >= 2) {
    lastLetter = word.slice(-2, -1);
  }

  // 小さい文字を通常の文字に変換
  const smallLetters = {
    "ゃ": "や",
    "ゅ": "ゆ",
    "ょ": "よ",
    "ぁ": "あ",
    "ぃ": "い",
    "ぅ": "う",
    "ぇ": "え",
    "ぉ": "お",
    "っ": "つ"
  };

  return smallLetters[lastLetter] || lastLetter;
}

// 履歴を表示する
function showShiritoriHistory() {

  shiritoriHistory.textContent =
    "つかったことば：" + shiritoriWords.join(" → ");

}

// ゲームを最初から始める
function startShiritoriGame() {

  // 「ん」で終わらない単語を集める
  const startWords = computerWords.filter(function(word) {
    return getShiritoriLastLetter(word) !== "ん";
  });

  // ランダムな番号を作る
  const randomIndex = Math.floor(
    Math.random() * startWords.length
  );

  // 最初の単語をランダムに選ぶ
  const firstWord = startWords[randomIndex];

  // ゲームの初期設定
  shiritoriWords = [firstWord];
  shiritoriFinished = false;

  // 最初の単語を設定
  shiritoriWord.textContent = firstWord;

  // 指文字画像を表示
  showShiritoriImages(firstWord);



  shiritoriMessage.textContent = "次はあなたの番だよ！";

  shiritoriInput.value = "";
  shiritoriInput.disabled = false;
  shiritoriAnswerButton.disabled = false;

  showShiritoriHistory();

}

// ゲームを終了する
function finishShiritori(message) {

  shiritoriFinished = true;

  shiritoriMessage.textContent = message;

  shiritoriInput.disabled = true;
  shiritoriAnswerButton.disabled = true;

}


 // 「しりとりをする」をクリック
shiritoriStartButton.addEventListener("click", function() {

  // 指文字表を非表示
  fingerChart.style.display = "none";

  // 開始ボタンを非表示
  shiritoriStartArea.hidden = true;

  // しりとりゲームを表示
  shiritoriGame.hidden = false;

  // 上部の説明文を変更
  fingerSubtitle.textContent = "※ひらがなで入力してください。";

  // ゲーム開始
  startShiritoriGame();

});


// 「こたえる」をクリック
shiritoriAnswerButton.addEventListener("click", function() {

  if (shiritoriFinished) {
    return;
  }

  // 入力した単語
  const answer = shiritoriInput.value.trim();

  // 最後に使った単語
  const previousWord =
    shiritoriWords[shiritoriWords.length - 1];

  // 次に必要な文字
  const lastLetter =
    getShiritoriLastLetter(previousWord);

  // 未入力チェック
  if (answer === "") {
    shiritoriMessage.textContent =
      "ことばをいれてね！";
    return;
  }

  // ひらがなチェック
  if (!/^[ぁ-ゖー]+$/.test(answer)) {
    shiritoriMessage.textContent =
      "ひらがなでいれてね！";
    return;
  }

  // 最初の文字チェック
  if (answer.charAt(0) !== lastLetter) {
      shiritoriMessage.textContent =
        "最後の指文字と同じ文字からはじめてね！";
    return;
  }

  // 同じ単語を使っていないか
  if (shiritoriWords.includes(answer)) {
    shiritoriMessage.textContent =
      "そのことばはもうつかったよ！";
    return;
  }

  // 「ん」で終わると負け
  if (getShiritoriLastLetter(answer) === "ん") {

    shiritoriWords.push(answer);
    showShiritoriHistory();

    finishShiritori(
      "「ん」でおわったので、あなたのまけ！"
    );

    return;
  }

  // プレイヤーの単語を保存
  shiritoriWords.push(answer);

  // コンピューターが使える単語を探す
  const nextLetter = getShiritoriLastLetter(answer);

  const candidates = computerWords.filter(function(word) {

    return (
      word.charAt(0) === nextLetter &&
      !shiritoriWords.includes(word) &&
      getShiritoriLastLetter(word) !== "ん"
    );

  });

  // コンピューターが答えられない場合
  if (candidates.length === 0) {

    showShiritoriHistory();

    finishShiritori(
      "コンピューターがこたえられません！あなたのかち！"
    );

    return;
  }

  // 候補からランダムに選ぶ
  const randomIndex =
    Math.floor(Math.random() * candidates.length);

  const computerAnswer = candidates[randomIndex];

  // コンピューターの単語を保存
  shiritoriWords.push(computerAnswer);

  // 画面に表示
  shiritoriWord.textContent = computerAnswer;

  // コンピューターが答えた単語の指文字画像を表示
  showShiritoriImages(computerAnswer);

  // 次の文字
  const computerLastLetter =
    getShiritoriLastLetter(computerAnswer);

  
    shiritoriMessage.textContent = "次はあなたの番だよ！";


  shiritoriInput.value = "";

  showShiritoriHistory();

});

// 「もういちど」をクリック
shiritoriRestartButton.addEventListener("click", function() {

  startShiritoriGame();

});


 // 「指文字表にもどる」をクリック
shiritoriBackButton.addEventListener("click", function() {

  // ゲームを非表示
  shiritoriGame.hidden = true;

  // 開始ボタンを表示
  shiritoriStartArea.hidden = false;

  // 指文字表を表示
  fingerChart.style.display = "block";

  // 上部の説明文を元に戻す
  fingerSubtitle.innerHTML =
    "画像をクリックすると、<br>" +
    "指文字を拡大表示できます。";

});







// ===============================
// 指文字カテゴリー切り替え時
// ===============================

fingerCategoryItems.forEach(function(item) {

  item.addEventListener("click", function() {

    // しりとりゲームを閉じる
    shiritoriGame.hidden = true;

    // 開始ボタンを元に戻す
    shiritoriStartArea.hidden = false;

    // 「指文字表」以外では開始ボタンを隠す
    if (item.dataset.category !== "chart") {
      shiritoriStartArea.hidden = true;
    }

  });

});

// 上部の「指文字」を押したとき
fingerButton.addEventListener("click", function() {

  // しりとりゲームを閉じる
  shiritoriGame.hidden = true;

  // 開始ボタンを表示
  shiritoriStartArea.hidden = false;

  // 指文字表を表示
  fingerChart.style.display = "block";

  // その他の一覧は非表示
  fingerItemContents.style.display = "none";

});








/* =========================
   指文字当てゲーム
========================= */

// ① 問題に使う名詞データ
const guessWords = [
  "りんご",
  "ばなな",
  "みかん",
  "いちご",
  "すいか",
  "ねこ",
  "いぬ",
  "うさぎ",
  "くま",
  "きつね",
  "たぬき",
  "こあら",
  "くじら",
  "かえる",
  "とまと",
  "たまご",
  "めがね",
  "くるま",
  "とけい",
  "かさ"
];

// ② HTMLの部品を取得
const guessStartArea = document.querySelector(
  "#finger-guess-start-area"
);

const guessStartButton = document.querySelector(
  "#finger-guess-start-button"
);

const guessGame = document.querySelector(
  "#finger-guess-game"
);

const guessImages = document.querySelector(
  "#finger-guess-images"
);

const guessInput = document.querySelector(
  "#finger-guess-input"
);

const guessAnswerButton = document.querySelector(
  "#finger-guess-answer-button"
);

const guessResult = document.querySelector(
  "#finger-guess-result"
);

const guessNextButton = document.querySelector(
  "#finger-guess-next-button"
);

const guessBackButton = document.querySelector(
  "#finger-guess-back-button"
);

// ③ 現在の正解を保存する変数
let currentGuessWord = "";

// 出題済みの単語を保存
let usedGuessWords = [];

// ④ 指文字画像を表示する関数
function showGuessImages(word) {

  // 前の画像を消す
  guessImages.innerHTML = "";

  // 単語を1文字ずつ分ける
  const letters = Array.from(word);

  letters.forEach(function(letter) {

    // 1文字分の枠
    const letterBox = document.createElement("div");
    letterBox.classList.add("guess-letter");

    // 指文字画像
    const image = document.createElement("img");

    image.src = "Fingerspelling/" + letter + ".png";
    image.alt = "問題の指文字";

    // 画像が見つからない場合
    image.onerror = function() {
      const missing = document.createElement("div");
      missing.textContent = "画像を準備中";
      image.replaceWith(missing);
    };

    letterBox.appendChild(image);
    guessImages.appendChild(letterBox);

  });

}

// ⑤ ランダムに問題を出す関数
function showNextGuessQuestion() {

  // 全問題を出し終わったらリセット
  if (usedGuessWords.length === guessWords.length) {
    usedGuessWords = [];
  }

  // まだ出題していない単語を集める
  const remainingWords = guessWords.filter(function(word) {
    return !usedGuessWords.includes(word);
  });

  // ランダムな番号を作る
  const randomIndex = Math.floor(
    Math.random() * remainingWords.length
  );

  // 正解の単語を保存
  currentGuessWord = remainingWords[randomIndex];

  // 出題済みに追加
  usedGuessWords.push(currentGuessWord);

  // 指文字画像を表示
  showGuessImages(currentGuessWord);

  // 入力欄をリセット
  guessInput.value = "";
  guessInput.disabled = false;

  // 回答ボタンを有効化
  guessAnswerButton.disabled = false;

  // 前の結果を消す
  guessResult.textContent = "";

  // 次の問題ボタンを隠す
  guessNextButton.hidden = true;

  // 入力欄にカーソルを合わせる
  guessInput.focus();

}

// ⑥ ゲーム開始ボタン
guessStartButton.addEventListener("click", function() {

  // 指文字表を隠す
  fingerChart.style.display = "none";

  // しりとり開始ボタンを隠す
  shiritoriStartArea.hidden = true;

  // 指文字当てゲーム開始ボタンを隠す
  guessStartArea.hidden = true;

  // しりとりゲームを隠す
  shiritoriGame.hidden = true;

  // 当てゲームを表示
  guessGame.hidden = false;

  // 上部の説明文を変更
  fingerSubtitle.textContent =
    "※ひらがなで入力してください。";

  // 出題履歴をリセット
  usedGuessWords = [];

  // 最初の問題を出す
  showNextGuessQuestion();

});

// ⑦ 回答を判定する関数
function checkGuessAnswer() {

  // 入力した文字を取得
  const answer = guessInput.value.trim();

  // 未入力の場合
  if (answer === "") {
    guessResult.textContent = "こたえを入力してね！";
    return;
  }

  // ひらがなのみ許可
  if (!/^[ぁ-ゖー]+$/.test(answer)) {
    guessResult.textContent =
      "ひらがなで入力してください。";
    return;
  }


// 正解・不正解を判定
if (answer === currentGuessWord) {

  showQuizAnswerWithImage(
    guessResult,
    currentGuessWord,
    true
  );

} else {

  showQuizAnswerWithImage(
    guessResult,
    currentGuessWord,
    false
  );

}


  // 回答後は再入力できないようにする
  guessInput.disabled = true;
  guessAnswerButton.disabled = true;

  // 次の問題ボタンを表示
  guessNextButton.hidden = false;

}

// ⑧ 「こたえる」をクリック
guessAnswerButton.addEventListener("click", function() {
  checkGuessAnswer();
});

// Enterキーでも回答
guessInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter" && !event.isComposing) {
    checkGuessAnswer();
  }
});

// ⑨ 「つぎの問題」をクリック
guessNextButton.addEventListener("click", function() {
  showNextGuessQuestion();
});

// ⑩ 指文字表に戻す関数
function closeGuessGame() {

  // ゲームを隠す
  guessGame.hidden = true;

  // 指文字表を表示
  fingerChart.style.display = "block";

  // 開始ボタンを表示
  guessStartArea.hidden = false;
  shiritoriStartArea.hidden = false;

  // 上部の説明文を戻す
  fingerSubtitle.innerHTML =
    "画像をクリックすると、<br>" +
    "指文字を拡大表示できます。";

}

// ⑪ 「指文字表にもどる」をクリック
guessBackButton.addEventListener("click", function() {
  closeGuessGame();
});

// ⑫ しりとり開始時は当てゲームのボタンを隠す
shiritoriStartButton.addEventListener("click", function() {
  guessStartArea.hidden = true;
  guessGame.hidden = true;
});

// ⑬ しりとりから戻ったらボタンを再表示
shiritoriBackButton.addEventListener("click", function() {
  guessStartArea.hidden = false;
});

// ⑭ 指文字のカテゴリー切り替え
fingerCategoryItems.forEach(function(item) {

  item.addEventListener("click", function() {

    guessGame.hidden = true;

    // 指文字表なら開始ボタンを表示
    guessStartArea.hidden =
      item.dataset.category !== "chart";

  });

});

// ⑮ 上部の「指文字」をクリックしたとき
fingerButton.addEventListener("click", function() {

  guessGame.hidden = true;
  guessStartArea.hidden = false;

  fingerSubtitle.innerHTML =
    "画像をクリックすると、<br>" +
    "指文字を拡大表示できます。";

});






// 手話クイズ：画像拡大・動画再生
quizVideo.addEventListener("click", function(event) {

  // 問題がない場合は何もしない
  if (!currentQuizItem) {
    return;
  }

  // 再生ボタンをクリックした場合
  if (event.target.closest(".video-play-icon")) {

    const iframe = document.createElement("iframe");

    iframe.src =
      "https://www.youtube.com/embed/" +
      encodeURIComponent(currentQuizItem.videoId) +
      "?autoplay=1&mute=1&playsinline=1";

    iframe.allow = "autoplay; encrypted-media; picture-in-picture";
    iframe.allowFullscreen = true;

    modalYoutube.replaceChildren(iframe);

    modalTitle.textContent = "手話動画";

    videoModal.style.display = "flex";

    return;
  }

  // 手話画像をクリックした場合
  if (event.target.closest(".quiz-question-image")) {

    modalImage.src = currentQuizItem.image;

    modalImage.alt = "問題の手話画像";

    imageModalTitle.textContent = "手話画像";

    imageModal.style.display = "flex";

  }

});








// =========================
// ドロップダウンメニュー
// =========================

const dropdownButton =
  document.querySelector("#dropdown-button");

const dropdownMenu =
  document.querySelector("#dropdown-menu");


// メニューボタンをクリック
dropdownButton.addEventListener("click", function() {

  // 表示・非表示を切り替える
  dropdownMenu.hidden = !dropdownMenu.hidden;

  dropdownButton.setAttribute(
    "aria-expanded",
    String(!dropdownMenu.hidden)
  );

});


// メニューの外側をクリックすると閉じる
document.addEventListener("click", function(event) {

  if (!event.target.closest(".dropdown")) {

    dropdownMenu.hidden = true;

    dropdownButton.setAttribute(
      "aria-expanded", "false"
    );

  }

});









// =========================
// ログイン・お問い合わせ
// =========================

// メニューボタン
const loginButton =
  document.querySelector("#login-button");

const contactButton =
  document.querySelector("#contact-button");

// モーダル画面
const loginModal =
  document.querySelector("#login-modal");

const contactModal =
  document.querySelector("#contact-modal");


// ログイン画面を開く
loginButton.addEventListener("click", function() {

  dropdownMenu.hidden = true;

  dropdownButton.setAttribute(
    "aria-expanded", "false"
  );

  loginModal.showModal();

});


// お問い合わせ画面を開く
contactButton.addEventListener("click", function() {

  dropdownMenu.hidden = true;

  dropdownButton.setAttribute(
    "aria-expanded", "false"
  );

  contactModal.showModal();

});


// =========================
// モーダルを閉じる
// =========================

const accountCloseButtons =
  document.querySelectorAll(".account-close");

accountCloseButtons.forEach(function(button) {

  button.addEventListener("click", function() {

    button.closest("dialog").close();

  });

});


// =========================
// パスワード表示切り替え
// =========================

const showPassword =
  document.querySelector("#show-password");

const loginPassword =
  document.querySelector("#login-password");

showPassword.addEventListener("change", function() {

  if (showPassword.checked) {

    loginPassword.type = "text";

  } else {

    loginPassword.type = "password";

  }

});





// =========================
// お問い合わせ送信処理（仮）
// =========================

const contactForm =
  document.querySelector("#contact-form");

contactForm.addEventListener("submit", function(event) {

  event.preventDefault();

  alert("お問い合わせの送信機能は現在準備中です。");

});










// =========================
// 新規アカウント登録
// =========================

const registerButton =
  document.querySelector("#register-button");

const registerModal =
  document.querySelector("#register-modal");

const registerForm =
  document.querySelector("#register-form");

const registerMessage =
  document.querySelector("#register-message");

const backToLogin =
  document.querySelector("#back-to-login");


// 新規登録画面を開く
registerButton.addEventListener("click", function() {

  loginModal.close();

  registerMessage.textContent = "";

  registerModal.showModal();

});


// ログイン画面に戻る
backToLogin.addEventListener("click", function() {

  registerModal.close();

  loginModal.showModal();

});


// アカウント登録処理
registerForm.addEventListener("submit", async function(event) {

  event.preventDefault();

  const formData = new FormData(registerForm);

  const submitButton =
    registerForm.querySelector(".account-submit");

  submitButton.disabled = true;

  registerMessage.textContent = "登録処理中です。";

  try {

    const response = await fetch("register.php", {

      method: "POST",

      body: formData

    });

    const result = await response.json();

    registerMessage.textContent = result.message;

    if (result.success) {

      registerMessage.style.color = "green";

      registerForm.reset();

    } else {

      registerMessage.style.color = "red";

    }

  } catch (error) {

    registerMessage.textContent =
      "通信エラーが発生しました。";

    registerMessage.style.color = "red";

  } finally {

    submitButton.disabled = false;

  }

});








// =========================
// ログイン・ログアウト機能
// =========================

const loginForm =
  document.querySelector("#login-form");

const loginMessage =
  document.querySelector("#login-message");

const logoutButton =
  document.querySelector("#logout-button");

const accountUser =
  document.querySelector("#account-user");

const loginMenuItem =
  document.querySelector("#login-menu-item");

const logoutMenuItem =
  document.querySelector("#logout-menu-item");

const mypageMenuItem =
  document.querySelector("#mypage-menu-item");


// =========================
// メニューの表示を切り替える
// =========================

function updateAccountMenu(loggedIn, username = "") {

  loginMenuItem.hidden = loggedIn;

  logoutMenuItem.hidden = !loggedIn;

  mypageMenuItem.hidden = !loggedIn;

  accountUser.hidden = !loggedIn;

  accountUser.textContent = loggedIn
    ? username + " さん"
    : "";

}


// =========================
// ログイン処理
// =========================

loginForm.addEventListener("submit", async function(event) {

  event.preventDefault();

  const formData = new FormData(loginForm);

  const submitButton =
    loginForm.querySelector(".account-submit");

  submitButton.disabled = true;

  loginMessage.textContent = "ログイン処理中です。";

  try {

    const response = await fetch("login.php", {

      method: "POST",

      body: formData

    });

    const result = await response.json();

    if (result.success) {

      updateAccountMenu(true, result.username);

      loginForm.reset();

      loginPassword.type = "password";

      loginMessage.textContent = "";

      loginModal.close();

      alert("ログインしました！");

    } else {

      loginMessage.textContent = result.message;

      loginMessage.style.color = "red";

    }

  } catch (error) {

    loginMessage.textContent =
      "通信エラーが発生しました。";

    loginMessage.style.color = "red";

  } finally {

    submitButton.disabled = false;

  }

});


// =========================
// ログアウト処理
// =========================

logoutButton.addEventListener("click", async function() {

  try {

    const response = await fetch("logout.php", {

      method: "POST"

    });

    const result = await response.json();

    if (result.success) {

      updateAccountMenu(false);

      dropdownMenu.hidden = true;

      dropdownButton.setAttribute(
        "aria-expanded", "false"
      );

      alert("ログアウトしました。");

    } else {

      alert("ログアウトに失敗しました。");

    }

  } catch (error) {

    alert("通信エラーが発生しました。");

  }

});


// =========================
// ログイン状態の確認
// =========================

async function checkLoginStatus() {

  try {

    const response = await fetch("session.php", {
      cache: "no-store"
    });

    const result = await response.json();

    updateAccountMenu(
      result.loggedIn,
      result.username
    );

  } catch (error) {

    console.error("ログイン状態の確認に失敗しました。");

  }

}

// ページを開いたときに実行
// checkLoginStatus();








// =========================
// パスワード再設定申請
// =========================

const forgotPasswordButton =
  document.querySelector("#forgot-password-button");

const forgotPasswordModal =
  document.querySelector("#forgot-password-modal");

const forgotPasswordForm =
  document.querySelector("#forgot-password-form");

const forgotPasswordMessage =
  document.querySelector("#forgot-password-message");

const forgotBackToLogin =
  document.querySelector("#forgot-back-to-login");


// パスワード再設定画面を開く
forgotPasswordButton.addEventListener("click", function() {

  loginModal.close();

  forgotPasswordMessage.textContent = "";

  forgotPasswordModal.showModal();

});


// ログイン画面に戻る
forgotBackToLogin.addEventListener("click", function() {

  forgotPasswordModal.close();

  loginModal.showModal();

});


// 再設定申請
forgotPasswordForm.addEventListener("submit", async function(event) {

  event.preventDefault();

  const formData = new FormData(forgotPasswordForm);

  const submitButton =
    forgotPasswordForm.querySelector(".account-submit");

  submitButton.disabled = true;

  forgotPasswordMessage.textContent = "処理中です。";

  try {

    const response = await fetch("forgot_password.php", {

      method: "POST",

      body: formData

    });

    const result = await response.json();

    forgotPasswordMessage.textContent = result.message;

    if (result.success) {

      forgotPasswordMessage.style.color = "green";

      forgotPasswordForm.reset();

    } else {

      forgotPasswordMessage.style.color = "red";

    }

  } catch (error) {

    forgotPasswordMessage.textContent =
      "通信エラーが発生しました。";

    forgotPasswordMessage.style.color = "red";

  } finally {

    submitButton.disabled = false;

  }

});







/* =========================
   手話カテゴリープルダウン
========================= */

const signCategoryDropdown =
  document.querySelector("#sign-category-dropdown");

const signCategoryToggle =
  document.querySelector("#sign-category-toggle");

const signCategoryLabel =
  document.querySelector("#sign-category-label");

const signCategoryOptions =
  document.querySelector("#sign-category-options");

const signCategoryList =
  document.querySelector("#sign-category-list");


// スマホの画面幅を判定
const categoryMediaQuery =
  window.matchMedia("(max-width: 768px)");


// メニューを閉じる関数
function closeSignCategoryMenu() {

  signCategoryOptions.hidden = true;

  signCategoryToggle.setAttribute(
    "aria-expanded", "false"
  );

}


// スマホ・パソコンに応じて
// カテゴリーボタンの配置を変更
function moveSignCategoryItems() {

  categoryItems.forEach(function(item) {

    if (categoryMediaQuery.matches) {

      // スマホの場合
      signCategoryOptions.appendChild(item);

    } else {

      // パソコンの場合
      signCategoryList.appendChild(item);

    }

  });

  closeSignCategoryMenu();

}


// 最初の配置
moveSignCategoryItems();


// 画面サイズが変わったとき
categoryMediaQuery.addEventListener(
  "change",
  moveSignCategoryItems
);


// プルダウンの開閉
signCategoryToggle.addEventListener(
  "click",
  function() {

    signCategoryOptions.hidden =
      !signCategoryOptions.hidden;

    signCategoryToggle.setAttribute(
      "aria-expanded",
      String(!signCategoryOptions.hidden)
    );

  }
);


// カテゴリーを選択したとき
categoryItems.forEach(function(item) {

  item.addEventListener("click", function() {

    // 未完成カテゴリーの場合はメニューを閉じない
if (item.classList.contains("category-incomplete")) {
  return;
}

    // 選択したカテゴリー名を表示
    signCategoryLabel.textContent =
      modeSwitch.dataset.category;

    // メニューを閉じる
    closeSignCategoryMenu();

  });

});


// メニューの外側を押したとき
document.addEventListener("click", function(event) {

  // 未完成カテゴリー用モーダルの操作では
  // プルダウンメニューを閉じない
  if (incompleteModal.contains(event.target)) {
    return;
  }

  if (!signCategoryDropdown.contains(event.target)) {

    closeSignCategoryMenu();

  }

});


// 手話ページに戻ったとき
signButton.addEventListener("click", function() {

  signCategoryLabel.textContent = "よく使う手話";

  closeSignCategoryMenu();

});












/* =========================
   未完成カテゴリー用モーダル
========================= */

// ×ボタンを押したとき
incompleteModalClose.addEventListener(
  "click",
  function() {

    incompleteModal.close();

  }
);


// モーダルの外側を押したとき
incompleteModal.addEventListener(
  "click",
  function(event) {

    if (event.target === incompleteModal) {

      const rect =
        incompleteModal.getBoundingClientRect();

      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {

        incompleteModal.close();

      }

    }

  }
);








/* =========================
   指文字カテゴリープルダウン
========================= */

const fingerCategoryDropdown =
  document.querySelector("#finger-category-dropdown");

const fingerCategoryToggle =
  document.querySelector("#finger-category-toggle");

const fingerCategoryLabel =
  document.querySelector("#finger-category-label");

const fingerCategoryOptions =
  document.querySelector("#finger-category-options");

const fingerCategoryList =
  document.querySelector("#finger-category-list");


// メニューを閉じる
function closeFingerCategoryMenu() {

  fingerCategoryOptions.hidden = true;

  fingerCategoryToggle.setAttribute(
    "aria-expanded", "false"
  );

}


// カテゴリーボタンを移動する
function moveFingerCategoryItems() {

  fingerCategoryItems.forEach(function(item) {

    if (categoryMediaQuery.matches) {

      // スマホの場合
      fingerCategoryOptions.appendChild(item);

    } else {

      // パソコンの場合
      fingerCategoryList.appendChild(item);

    }

  });

  closeFingerCategoryMenu();

}


// 最初の配置
moveFingerCategoryItems();


// 画面サイズが変わったとき
categoryMediaQuery.addEventListener(
  "change",
  moveFingerCategoryItems
);


// プルダウンの開閉
fingerCategoryToggle.addEventListener(
  "click",
  function() {

    fingerCategoryOptions.hidden =
      !fingerCategoryOptions.hidden;

    fingerCategoryToggle.setAttribute(
      "aria-expanded",
      String(!fingerCategoryOptions.hidden)
    );

  }
);


// カテゴリーを押したとき
fingerCategoryItems.forEach(function(item) {

  item.addEventListener("click", function() {

    // 選択したカテゴリー名を表示する
    fingerCategoryLabel.textContent =
      item.textContent.trim();

    // プルダウンメニューを閉じる
    closeFingerCategoryMenu();

  });

});


// メニューの外側を押したとき
document.addEventListener("click", function(event) {

  // モーダルを操作した場合は閉じない
  if (incompleteModal.contains(event.target)) {
    return;
  }

  if (!fingerCategoryDropdown.contains(event.target)) {

    closeFingerCategoryMenu();

  }

});


// 上部の「指文字」を押したとき
fingerButton.addEventListener("click", function() {

  fingerCategoryLabel.textContent = "指文字表";

  closeFingerCategoryMenu();

});














