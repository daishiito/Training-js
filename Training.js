const suits = ["spades", "hearts", "clubs", "diamonds"];
const numbers = [
  "ace",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "jack",
  "queen",
  "king",
];
const deck = [];

suits.forEach((s) => numbers.forEach((r) => deck.push({ suit: s, number: r })));

function shuffle(deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
}

const parent_player = deck.splice(0, 5);
const child_player = deck.splice(0, 5);

const values = {
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  jack: 11,
  queen: 12,
  king: 13,
  ace: 14,
};

const countCards = (player, key = "number") => {
  const counts = {};
  const increment = 1;
  player.forEach((card) => {
    const rank = card[key];
    if (counts[rank] === undefined) {
      counts[rank] = increment;
    } else {
      counts[rank] += increment;
    }
  });

  return counts;
};
//ハイカード
const getHighCard = (player) => {
  const rank_value = player.map((card) => values[card.number]);
  const maxValue = Math.max(...rank_value);
  return player.find((card) => values[card.number] === maxValue);
};
//ワンペア
const getOnePair = (player, numberCounts) => {
  const pair_count = 2;
  const pairCard = Object.keys(numberCounts).find(
    (rank) => numberCounts[rank] === pair_count
  );
  return pairCard ? player.filter((card) => card.number === pairCard) : null;
};
//ツーペア
const getTwoPair = (player, numberCounts) => {
  const pair_count = 2;
  const two_pair_count = 2;
  const twoPairCard = Object.keys(numberCounts).filter(
    (rank) => numberCounts[rank] === pair_count
  );
  return twoPairCard.length === two_pair_count
    ? player.filter(
        (card) =>
          card.number === twoPairCard[0] || card.number === twoPairCard[1]
      )
    : null;
};
//スリーオブカインド
const getThreeCard = (player, numberCounts) => {
  const three_pair_count = 3;
  const threeCard = Object.keys(numberCounts).find(
    (rank) => numberCounts[rank] === three_pair_count
  );
  return threeCard ? player.filter((card) => card.number === threeCard) : null;
};
//ストレート
const getStraight = (player) => {
  const straight_judgement = 5;
  const ace_high = 14;
  const ace_row = 1;
  const increment = 1;
  const decrement = 1;
  const rank = player.map((card) => values[card.number]);
  if (rank.includes(ace_high)) rank.push(ace_row);
  rank.sort((a, b) => a - b);
  for (let i = 0; i < straight_judgement - decrement; i++) {
    if (rank[i] + increment !== rank[i + increment]) return null;
  }
  return player;
};
//フラッシュ
const getFlash = (player, suitCounts) => {
  const flash_pair_count = 5;
  const flashCard = Object.keys(suitCounts).find(
    (rank) => suitCounts[rank] === flash_pair_count
  );
  return flashCard ? player.filter((card) => card.suit === flashCard) : null;
};
//フルハウス
const getFullHouse = (player, numberCounts) => {
  const three_pair_count = 3;
  const two_pair_count = 2;
  const threeCard = Object.keys(numberCounts).find(
    (rank) => numberCounts[rank] === three_pair_count
  );
  const pairCard = Object.keys(numberCounts).find(
    (rank) =>
      numberCounts[rank] === two_pair_count &&
      numberCounts[rank] !== three_pair_count
  );
  return threeCard && pairCard
    ? player.filter(
        (card) => card.number === threeCard || card.number === pairCard
      )
    : null;
};
//フォーカード
const getfourPair = (player, numberCounts) => {
  const four_pair_count = 4;
  const fourPairCard = Object.keys(numberCounts).find(
    (rank) => numberCounts[rank] === four_pair_count
  );
  return fourPairCard
    ? player.filter((card) => card.number === fourPairCard)
    : null;
};
//ストレートフラッシュ
const getStraightFlash = (player, suitCounts) => {
  const flash_pair_count = 5;
  const increment = 1;
  const flashCard = Object.keys(suitCounts).find(
    (rank) => suitCounts[rank] === flash_pair_count
  );
  if (!flashCard) return null;
  const straightflashcards = player.filter((card) => card.suit === flashCard);

  const straight_judgement = 5;
  const ace_high = 14;
  const ace_row = 1;
  const decrement = 1;
  const rank_2 = straightflashcards.map((card) => values[card.number]);
  if (rank_2.includes(ace_high)) rank_2.push(ace_row);
  rank_2.sort((a, b) => a - b);
  for (let i = 0; i < straight_judgement - decrement; i++) {
    if (rank_2[i] + increment !== rank_2[i + increment]) return null;
  }
  return straightflashcards;
};
//ロイヤルフラッシュ
const getRoyalFlash = (player, suitCounts) => {
  const flash_pair_count = 5;
  const flashCard = Object.keys(suitCounts).find(
    (rank) => suitCounts[rank] === flash_pair_count
  );
  if (!flashCard) return null;
  const straightflashcards = player.filter((card) => card.suit === flashCard);

  const rank_2 = straightflashcards
    .map((card) => values[card.number])
    .sort((a, b) => a - b);
  const royal = [10, 11, 12, 13, 14];
  return rank_2.every((num, i) => num === royal[i]) ? straightflashcards : null;
};

//インデックス番号の大きさで順位を決める
const roleRanks = [
  "ハイカード",
  "ワンペア",
  "ツーペア",
  "スリーオブアカインド",
  "ストレート",
  "フラッシュ",
  "フルハウス",
  "フォーカード",
  "ストレートフラッシュ",
  "ロイヤルフラッシュ",
];

//親子のそれぞれの役は何なのかを確認
const getRoleName = (player) => {
  const numberCounts = countCards(player, "number");
  const suitCounts = countCards(player, "suit");
  if (getRoyalFlash(player, suitCounts)) {
    return "ロイヤルフラッシュ";
  }
  if (getStraightFlash(player, suitCounts)) {
    return "ストレートフラッシュ";
  }
  if (getfourPair(player, numberCounts)) {
    return "フォーカード";
  }
  if (getFullHouse(player, numberCounts)) {
    return "フルハウス";
  }
  if (getFlash(player, suitCounts)) {
    return "フラッシュ";
  }
  if (getStraight(player)) {
    return "ストレート";
  }
  if (getThreeCard(player, numberCounts)) {
    return "スリーオブカインド";
  }
  if (getTwoPair(player, numberCounts)) {
    return "ツーペア";
  }
  if (getOnePair(player, numberCounts)) {
    return "ワンペア";
  }
  return "ハイカード";
};

//勝敗判定
const judgeWinner = (parentRole, childRole) => {
  const parentRank = roleRanks.indexOf(parentRole);
  const childRank = roleRanks.indexOf(childRole);
  if (parentRank > childRank) {
    return "親の勝ち";
  }
  if (parentRank < childRank) {
    return "子の勝ち";
  }
  const highCard = 0;
  if (parentRank === highCard) {
    const p = parent_player
      .map((card) => values[card.number])
      .sort((a, b) => b - a);
    const c = child_player
      .map((card) => values[card.number])
      .sort((a, b) => b - a);

    for (let i = 0; i < p.length; i++) {
      if (p[i] > c[i]) {
        return "親の勝ち";
      }
      if (p[i] < c[i]) {
        return "子の勝ち";
      }
    }
    return "引分";
  }
  return "引分";
};

//画像のカード登録
const getCard = (card) => {
  return `img/${card.suit}_${card.number}.png`;
};

const displayCard = (player, containerSelector) => {
  const container = document.querySelector(containerSelector);
  const cardDivs = container.querySelectorAll(".card");

  player.forEach((card, i) => {
    const imgFile = getCard(card);
    cardDivs[
      i
    ].innerHTML = `<img src="${imgFile}" alt="${card.number} ${card.suit}">`;
  });
};

const startBtn = document.querySelector(".start_btn");

startBtn.addEventListener("click", () => {
  const newDeck = [];
  suits.forEach((s) =>
    numbers.forEach((r) => newDeck.push({ suit: s, number: r }))
  );
  shuffle(newDeck);

  parent_player.length = 0;
  child_player.length = 0;
  parent_player.push(...newDeck.splice(0, 5));
  child_player.push(...newDeck.splice(0, 5));

  const parentRole = getRoleName(parent_player);
  const childRole = getRoleName(child_player);
  const winner = judgeWinner(parentRole, childRole);

  document.querySelector(".top_row .box").textContent = winner;
  document.querySelector(".bottom_row .box").textContent = winner;
  document.querySelector("#parent_role").textContent = parentRole;
  document.querySelector("#child_role").textContent = childRole;

  displayCard(parent_player, "#parent_cards");
  displayCard(child_player, "#child_cards");
});
